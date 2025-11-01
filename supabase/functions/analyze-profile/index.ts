import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Não autenticado' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      console.error('User error:', userError);
      return new Response(JSON.stringify({ error: 'Usuário inválido' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('coins_balance')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      console.error('Profile error:', profileError);
      return new Response(JSON.stringify({ error: 'Perfil não encontrado' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (profile.coins_balance < 1) {
      return new Response(JSON.stringify({ 
        error: 'Coins insuficientes',
        message: 'Você precisa comprar coins para fazer avaliações',
        coins_balance: profile.coins_balance,
        redirect: '/coins'
      }), {
        status: 402,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { imageBase64 } = await req.json();
    
    const fileName = `${user.id}/${Date.now()}.png`;
    const imageBuffer = Uint8Array.from(atob(imageBase64.split(',')[1]), c => c.charCodeAt(0));
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('analysis-screenshots')
      .upload(fileName, imageBuffer, {
        contentType: 'image/png',
        upsert: false,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return new Response(JSON.stringify({ error: 'Erro ao salvar imagem' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Mock analysis result
    const analysisResult = {
      overallScore: Math.floor(Math.random() * 30) + 60,
      profilePhoto: { 
        score: Math.floor(Math.random() * 30) + 65, 
        feedback: {
          'pt-BR': 'Sua foto de perfil está boa!',
          'en': 'Your profile photo is good!',
          'es': '¡Tu foto de perfil está bien!'
        },
        tips: {
          'pt-BR': ['Use boa iluminação', 'Mantenha o fundo limpo'],
          'en': ['Use good lighting', 'Keep background clean'],
          'es': ['Usa buena iluminación', 'Mantén el fondo limpio']
        }
      },
      bio: { 
        score: Math.floor(Math.random() * 30) + 65, 
        feedback: {
          'pt-BR': 'Bio bem estruturada!',
          'en': 'Well-structured bio!',
          'es': '¡Bio bien estructurada!'
        },
        tips: {
          'pt-BR': ['Adicione mais emojis', 'Inclua call-to-action'],
          'en': ['Add more emojis', 'Include call-to-action'],
          'es': ['Agrega más emojis', 'Incluye call-to-action']
        }
      },
      username: { 
        score: Math.floor(Math.random() * 30) + 70, 
        feedback: {
          'pt-BR': 'Username memorável!',
          'en': 'Memorable username!',
          'es': '¡Username memorable!'
        },
        tips: {
          'pt-BR': ['Mantenha consistência'],
          'en': ['Keep consistency'],
          'es': ['Mantén consistencia']
        }
      },
      cta: { 
        score: Math.floor(Math.random() * 30) + 60, 
        feedback: {
          'pt-BR': 'CTA claro!',
          'en': 'Clear CTA!',
          'es': '¡CTA claro!'
        },
        tips: {
          'pt-BR': ['Use verbos de ação'],
          'en': ['Use action verbs'],
          'es': ['Usa verbos de acción']
        }
      },
      bioLink: { 
        score: Math.floor(Math.random() * 30) + 65, 
        feedback: {
          'pt-BR': 'Link funcional!',
          'en': 'Functional link!',
          'es': '¡Link funcional!'
        },
        tips: {
          'pt-BR': ['Teste regularmente'],
          'en': ['Test regularly'],
          'es': ['Prueba regularmente']
        }
      },
      highlights: { 
        score: Math.floor(Math.random() * 30) + 70, 
        feedback: {
          'pt-BR': 'Destaques organizados!',
          'en': 'Organized highlights!',
          'es': '¡Destacados organizados!'
        },
        tips: {
          'pt-BR': ['Atualize frequentemente'],
          'en': ['Update frequently'],
          'es': ['Actualiza frecuentemente']
        }
      },
      priorities: {
        'pt-BR': [
          { title: 'Melhorar iluminação da foto', description: 'Usar luz natural ou ring light', impact: 'alto' },
          { title: 'Adicionar emojis na bio', description: 'Tornar mais visual', impact: 'médio' }
        ],
        'en': [
          { title: 'Improve photo lighting', description: 'Use natural light or ring light', impact: 'high' },
          { title: 'Add emojis to bio', description: 'Make it more visual', impact: 'medium' }
        ],
        'es': [
          { title: 'Mejorar iluminación de foto', description: 'Usar luz natural o ring light', impact: 'alto' },
          { title: 'Agregar emojis en bio', description: 'Hacerla más visual', impact: 'medio' }
        ]
      }
    };

    const { data: analysisId, error: processError } = await supabase.rpc('process_analysis', {
      p_user_id: user.id,
      p_screenshot_url: uploadData.path,
      p_overall_score: analysisResult.overallScore,
      p_analysis_data: analysisResult,
    });

    if (processError) {
      console.error('Process error:', processError);
      return new Response(JSON.stringify({ error: 'Erro ao processar análise' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({
      success: true,
      analysis: analysisResult,
      coins_remaining: profile.coins_balance - 1,
      analysis_id: analysisId,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
