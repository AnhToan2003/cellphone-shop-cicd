export const STORE_NAME = "AT Store";
export const STORE_PHONE_RAW = "0794460285";
export const STORE_PHONE_DISPLAY = "0794 460 285";

const LEGACY_BRAND_PATTERN =
  /ng[oọ]c\s*tri[eế]t\s*store|ngoctrietstore|ngoc\s*triet/gi;
const LEGACY_PHONE_PATTERN =
  /039[\s.-]*555[\s.-]*4268|0922[\s.-]*444[\s.-]*444/g;

/**
 * Replace legacy brand name and phone strings in stored records so API responses stay consistent.
 */
export const rebrandLegacyText = (value) => {
  if (typeof value !== "string" || !value) {
    return value;
  }
  return value
    .replace(LEGACY_BRAND_PATTERN, STORE_NAME)
    .replace(LEGACY_PHONE_PATTERN, STORE_PHONE_DISPLAY);
};

export const rebrandObjectFields = (record, fields = []) => {
  if (!record || typeof record !== "object") {
    return record;
  }
  const next = { ...record };
  fields.forEach((field) => {
    if (typeof next[field] === "string") {
      next[field] = rebrandLegacyText(next[field]);
    }
  });
  return next;
};
