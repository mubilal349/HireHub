import { supabase } from "../lib/supabase";

// Get authenticated recruiter
const getAuthenticatedRecruiter = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error("You must be logged in.");
  }

  if (user.user_metadata?.role !== "recruiter") {
    throw new Error("Only recruiters can manage company profiles.");
  }

  return user;
};

// Get company profile of the logged-in recruiter
export const getCompanyProfile = async () => {
  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("recruiter_id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data;
};

// Create or update company profile
export const saveCompanyProfile = async (companyData) => {
  const user = await getAuthenticatedRecruiter();

  const {
    company_name,
    company_description,
    industry,
    website,
    location,
    company_size,
  } = companyData;

  if (!company_name?.trim()) {
    throw new Error("Company name is required.");
  }

  // Check whether this recruiter already has a company profile
  const { data: existingCompany, error: fetchError } = await supabase
    .from("companies")
    .select("id")
    .eq("recruiter_id", user.id)
    .maybeSingle();

  if (fetchError) throw fetchError;

  const profileData = {
    recruiter_id: user.id,
    company_name: company_name.trim(),
    company_description: company_description?.trim() || null,
    industry: industry?.trim() || null,
    website: website?.trim() || null,
    location: location?.trim() || null,
    company_size: company_size || null,
    updated_at: new Date().toISOString(),
  };

  let result;

  if (existingCompany) {
    result = await supabase
      .from("companies")
      .update(profileData)
      .eq("id", existingCompany.id)
      .eq("recruiter_id", user.id)
      .select()
      .single();
  } else {
    result = await supabase
      .from("companies")
      .insert(profileData)
      .select()
      .single();
  }

  if (result.error) throw result.error;

  return result.data;
};

// Upload company logo to Supabase Storage
export const uploadCompanyLogo = async (file) => {
  const user = await getAuthenticatedRecruiter();

  if (!file) {
    throw new Error("Please select a company logo.");
  }

  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only PNG, JPG, and WEBP images are allowed.");
  }

  if (file.size > 2 * 1024 * 1024) {
    throw new Error("Company logo must be smaller than 2 MB.");
  }

  const fileExtension = file.name.split(".").pop().toLowerCase();
  const filePath = `${user.id}/company-logo.${fileExtension}`;

  // Remove any previous logo with a different extension
  const { data: existingFiles, error: listError } = await supabase.storage
    .from("company-logos")
    .list(user.id);

  if (listError) throw listError;

  if (existingFiles?.length) {
    const oldPaths = existingFiles.map(
      (existingFile) => `${user.id}/${existingFile.name}`,
    );

    const { error: removeError } = await supabase.storage
      .from("company-logos")
      .remove(oldPaths);

    if (removeError) throw removeError;
  }

  const { error: uploadError } = await supabase.storage
    .from("company-logos")
    .upload(filePath, file, {
      upsert: true,
      contentType: file.type,
    });

  if (uploadError) throw uploadError;

  const { data: publicUrlData } = supabase.storage
    .from("company-logos")
    .getPublicUrl(filePath);

  const logoUrl = publicUrlData.publicUrl;

  // Save logo URL in the recruiter's company record
  const { data: company, error: companyError } = await supabase
    .from("companies")
    .update({
      logo_url: logoUrl,
      updated_at: new Date().toISOString(),
    })
    .eq("recruiter_id", user.id)
    .select()
    .single();

  if (companyError) throw companyError;

  return company;
};
