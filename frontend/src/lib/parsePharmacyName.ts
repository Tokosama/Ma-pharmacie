const NEW_PHARMACY_PREFIX = /^\s*nouvelle\s+pharmacie\s+/i;

export const parsePharmacyName = (fullName: string) => {
  const isNew = NEW_PHARMACY_PREFIX.test(fullName);

  return {
    label: isNew ? "Nouvelle Pharmacie" : "Pharmacie",
    name: isNew ? fullName.replace(NEW_PHARMACY_PREFIX, "") : fullName,
  };
};