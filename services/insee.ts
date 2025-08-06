

import { EtablissementResponse } from '@/types/insee';

class InseeService {
  private baseUrl = 'https://api.insee.fr/api-sirene/3.11';

  async searchEtablissements(
    dateDebut: string,
    dateFin: string,
    region?: string,
    activite?: string,
    page: number = 1
  ): Promise<EtablissementResponse> {
    
    console.log('=== INSEE Service Debug ===');
    console.log('Input params:');
    console.log('- dateDebut:', dateDebut);
    console.log('- dateFin:', dateFin);
    console.log('- region:', region);
    console.log('- activite:', activite);
    console.log('- page:', page);

    // Construction de la requête
    let query = `dateCreationEtablissement:[${dateDebut} TO ${dateFin}]`;
    console.log('Base query:', query);
    
    if (region && region !== 'all') {
      // Récupération des départements de la région pour filtrer
      const departements = this.getDepartementsRegion(region);
      console.log('Départements for region', region, ':', departements);
      if (departements.length > 0) {
        const depQuery = departements.map(dep => `codeCommuneEtablissement:${dep}*`).join(' OR ');
        query += ` AND (${depQuery})`;
        console.log('Query with region filter:', query);
      }
    }

    if (activite) {
      query += ` AND activitePrincipaleEtablissement:${activite}*`;
      console.log('Query with activity filter:', query);
    }

    const params = new URLSearchParams({
      q: query,
      nombre: '20',
      debut: ((page - 1) * 20).toString(),
      // Champs corrects selon la documentation API INSEE
      champs: 'siret,siren,nic,dateCreationEtablissement,trancheEffectifsEtablissement,activitePrincipaleEtablissement,etablissementSiege,denominationUniteLegale,nomUniteLegale,prenom1UniteLegale,categorieJuridiqueUniteLegale,activitePrincipaleUniteLegale,numeroVoieEtablissement,typeVoieEtablissement,libelleVoieEtablissement,codePostalEtablissement,libelleCommuneEtablissement'
    });

    const fullUrl = `${this.baseUrl}/siret?${params}`;
    console.log('Full URL:', fullUrl);
    console.log('API Key present:', !!process.env.INSEE_API_KEY);
    console.log('API Key first 10 chars:', process.env.INSEE_API_KEY?.substring(0, 10) + '...');

    const headers = {
      'X-INSEE-Api-Key-Integration': process.env.INSEE_API_KEY!,
      'Accept': 'application/json',
    };
    console.log('Request headers:', Object.keys(headers));

    try {
      console.log('🚀 Making request to INSEE API...');
      const response = await fetch(fullUrl, { headers });
      
      console.log('Response status:', response.status);
      console.log('Response statusText:', response.statusText);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API Error Response:', errorText);
        throw new Error(`Erreur API INSEE: ${response.status} - ${response.statusText} - ${errorText}`);
      }

      const responseText = await response.text();
      console.log('Raw response (first 200 chars):', responseText.substring(0, 200));

      let data;
      try {
        data = JSON.parse(responseText);
        console.log('✅ JSON parsing successful');
        console.log('Response structure:', {
          hasHeader: !!data.header,
          hasEtablissements: !!data.etablissements,
          etablissementsCount: data.etablissements?.length || 0,
          total: data.header?.total
        });
      } catch (parseError) {
        console.error('❌ JSON parsing failed:', parseError);
        console.error('Response content type:', response.headers.get('content-type'));
        throw new Error(`Impossible de parser la réponse JSON: ${parseError}`);
      }

      return data;
    } catch (fetchError) {
      console.error('❌ Fetch error:', fetchError);
      throw fetchError;
    }
  }

  // Mapping simplifié des départements par région (codes INSEE)
  private getDepartementsRegion(regionCode: string): string[] {
    const departements: Record<string, string[]> = {
      '11': ['75', '77', '78', '91', '92', '93', '94', '95'], // Île-de-France
      '24': ['18', '28', '36', '37', '41', '45'], // Centre-Val de Loire
      '27': ['21', '25', '39', '58', '70', '71', '89', '90'], // Bourgogne-Franche-Comté
      '28': ['14', '27', '50', '61', '76'], // Normandie
      '32': ['02', '59', '60', '62', '80'], // Hauts-de-France
      '44': ['08', '10', '51', '52', '55'], // Grand Est
      '52': ['44', '49', '53', '72', '85'], // Pays de la Loire
      '53': ['22', '29', '35', '56'], // Bretagne
      '75': ['16', '17', '19', '23', '24', '33', '40', '47', '64', '79', '86', '87'], // Nouvelle-Aquitaine
      '76': ['09', '11', '12', '30', '31', '32', '34', '46', '48', '65', '66', '81', '82'], // Occitanie
      '84': ['01', '03', '07', '15', '26', '38', '42', '43', '63', '69', '73', '74'], // Auvergne-Rhône-Alpes
      '93': ['04', '05', '06', '13', '83', '84'], // Provence-Alpes-Côte d'Azur
      '94': ['20'], // Corse
    };

    return departements[regionCode] || [];
  }
}

export const inseeService = new InseeService();