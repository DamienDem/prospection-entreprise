// pages/api/auth/token.ts
import { NextApiRequest, NextApiResponse } from 'next';
import InseeAPI from '../../../lib/insee-api';

const inseeAPI = new InseeAPI();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Cette fonction est interne, on l'utilise pour tester la connexion
    await inseeAPI.searchEntreprises({
      dateCreationDebut: '2024-01-01',
      departements: ['59'],
      nombre: 1
    });
    
    res.status(200).json({ message: 'Token obtenu avec succès' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de l\'authentification' });
  }
}