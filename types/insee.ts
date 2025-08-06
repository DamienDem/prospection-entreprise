
export interface EtablissementResponse {
  header: {
    statut: number;
    message: string;
    total: number;
    debut: number;
    nombre: number;
  };
  etablissements: Etablissement[];
}

export interface Etablissement {
  siren: string;
  nic: string;
  siret: string;
  statutDiffusionEtablissement?: string;
  dateCreationEtablissement: string;
  trancheEffectifsEtablissement?: string;
  anneeEffectifsEtablissement?: string;
  activitePrincipaleEtablissement?: string;
  dateDernierTraitementEtablissement?: string;
  etablissementSiege: boolean;
  nombrePeriodesEtablissement?: number;
  
  // Champs de l'unité légale (directement dans l'établissement)
  denominationUniteLegale?: string;
  nomUniteLegale?: string;
  prenom1UniteLegale?: string;
  categorieJuridiqueUniteLegale?: string;
  activitePrincipaleUniteLegale?: string;
  
  // Champs d'adresse (directement dans l'établissement)
  numeroVoieEtablissement?: string;
  typeVoieEtablissement?: string;
  libelleVoieEtablissement?: string;
  codePostalEtablissement?: string;
  libelleCommuneEtablissement?: string;
  codeCommuneEtablissement?: string;
}

// Types simplifiés car les données sont maintenant plates
export interface UniteLegale {
  denominationUniteLegale?: string;
  nomUniteLegale?: string;
  prenom1UniteLegale?: string;
  categorieJuridiqueUniteLegale?: string;
  activitePrincipaleUniteLegale?: string;
}

export interface AdresseEtablissement {
  numeroVoieEtablissement?: string;
  typeVoieEtablissement?: string;
  libelleVoieEtablissement?: string;
  codePostalEtablissement?: string;
  libelleCommuneEtablissement?: string;
  codeCommuneEtablissement?: string;
}

export interface Region {
  code: string;
  nom: string;
}

export interface SearchFilters {
  dateDebut: string;
  dateFin: string;
  region: string;
  activite?: string;
  page: number;
}