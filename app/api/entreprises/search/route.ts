import { NextRequest, NextResponse } from 'next/server';
import { inseeService } from '@/services/insee';

export async function GET(request: NextRequest) {
  console.log('=== API Route Debug (Next.js 15) ===');
  console.log('Request URL:', request.url);
  console.log('INSEE_API_KEY exists:', !!process.env.INSEE_API_KEY);

  try {
    const { searchParams } = new URL(request.url);
    const dateDebut = searchParams.get('dateDebut');
    const dateFin = searchParams.get('dateFin');
    const region = searchParams.get('region');
    const activite = searchParams.get('activite');
    const page = searchParams.get('page') || '1';

    console.log('Extracted params:');
    console.log('- dateDebut:', dateDebut);
    console.log('- dateFin:', dateFin);
    console.log('- region:', region);

    if (!dateDebut || !dateFin) {
      return NextResponse.json(
        { message: 'Les paramètres dateDebut et dateFin sont obligatoires' },
        { status: 400 }
      );
    }

    console.log('🚀 Calling INSEE service...');
    const result = await inseeService.searchEtablissements(
      dateDebut,
      dateFin,
      region || undefined,
      activite || undefined,
      parseInt(page)
    );

    console.log('✅ INSEE service success');
    return NextResponse.json(result);
  } catch (error) {
    console.error('❌ API Route Error:', error);
    return NextResponse.json(
      { 
        message: 'Erreur lors de la recherche d\'entreprises',
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      },
      { status: 500 }
    );
  }
}