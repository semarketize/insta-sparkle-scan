import "https://deno.land/x/xhr@0.1.0/mod.ts";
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
    
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return new Response(JSON.stringify({ error: 'Imagem não fornecida' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Extract base64 data
    const base64Parts = imageBase64.split(',');
    const base64Data = base64Parts.length > 1 ? base64Parts[1] : base64Parts[0];
    
    let imageBuffer: Uint8Array;
    try {
      imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
    } catch {
      return new Response(JSON.stringify({ error: 'Formato de imagem inválido' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate file size (max 5MB)
    const MAX_FILE_SIZE = 5 * 1024 * 1024;
    if (imageBuffer.length > MAX_FILE_SIZE) {
      return new Response(JSON.stringify({ error: 'Imagem muito grande. Máximo 5MB.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate image type by checking magic bytes
    const isPNG = imageBuffer[0] === 0x89 && imageBuffer[1] === 0x50 && imageBuffer[2] === 0x4E && imageBuffer[3] === 0x47;
    const isJPEG = imageBuffer[0] === 0xFF && imageBuffer[1] === 0xD8 && imageBuffer[2] === 0xFF;
    const isWebP = imageBuffer[8] === 0x57 && imageBuffer[9] === 0x45 && imageBuffer[10] === 0x42 && imageBuffer[11] === 0x50;
    
    if (!isPNG && !isJPEG && !isWebP) {
      return new Response(JSON.stringify({ error: 'Formato de imagem não suportado. Use PNG, JPEG ou WebP.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate image dimensions by parsing headers
    let width = 0;
    let height = 0;
    
    if (isPNG) {
      // PNG: width at bytes 16-19, height at bytes 20-23 (big endian)
      if (imageBuffer.length >= 24) {
        width = (imageBuffer[16] << 24) | (imageBuffer[17] << 16) | (imageBuffer[18] << 8) | imageBuffer[19];
        height = (imageBuffer[20] << 24) | (imageBuffer[21] << 16) | (imageBuffer[22] << 8) | imageBuffer[23];
      }
    } else if (isJPEG) {
      // JPEG: scan for SOF0/SOF2 markers to find dimensions
      let offset = 2;
      while (offset < imageBuffer.length - 9) {
        if (imageBuffer[offset] === 0xFF) {
          const marker = imageBuffer[offset + 1];
          // SOF0 (0xC0) or SOF2 (0xC2) contain dimensions
          if (marker === 0xC0 || marker === 0xC2) {
            height = (imageBuffer[offset + 5] << 8) | imageBuffer[offset + 6];
            width = (imageBuffer[offset + 7] << 8) | imageBuffer[offset + 8];
            break;
          }
          // Skip to next marker
          const segmentLength = (imageBuffer[offset + 2] << 8) | imageBuffer[offset + 3];
          offset += 2 + segmentLength;
        } else {
          offset++;
        }
      }
    } else if (isWebP) {
      // WebP: check VP8 or VP8L chunk for dimensions
      if (imageBuffer.length >= 30) {
        // Check for VP8 (lossy) at offset 12
        if (imageBuffer[12] === 0x56 && imageBuffer[13] === 0x50 && imageBuffer[14] === 0x38 && imageBuffer[15] === 0x20) {
          // VP8 format: dimensions at bytes 26-29
          width = ((imageBuffer[26] | (imageBuffer[27] << 8)) & 0x3FFF);
          height = ((imageBuffer[28] | (imageBuffer[29] << 8)) & 0x3FFF);
        }
        // Check for VP8L (lossless) at offset 12
        else if (imageBuffer[12] === 0x56 && imageBuffer[13] === 0x50 && imageBuffer[14] === 0x38 && imageBuffer[15] === 0x4C) {
          // VP8L format: dimensions encoded in first 4 bytes after signature
          const bits = (imageBuffer[21] | (imageBuffer[22] << 8) | (imageBuffer[23] << 16) | (imageBuffer[24] << 24));
          width = (bits & 0x3FFF) + 1;
          height = ((bits >> 14) & 0x3FFF) + 1;
        }
      }
    }
    
    // Validate dimensions (min 100x100, max 4096x4096)
    const MIN_DIMENSION = 100;
    const MAX_DIMENSION = 4096;
    
    if (width < MIN_DIMENSION || height < MIN_DIMENSION) {
      console.log(`Image too small: ${width}x${height}`);
      return new Response(JSON.stringify({ 
        error: `Imagem muito pequena. Dimensões mínimas: ${MIN_DIMENSION}x${MIN_DIMENSION}px.` 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    
    if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
      console.log(`Image too large: ${width}x${height}`);
      return new Response(JSON.stringify({ 
        error: `Imagem muito grande. Dimensões máximas: ${MAX_DIMENSION}x${MAX_DIMENSION}px.` 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    
    console.log(`Image validated: ${width}x${height}px, format: ${isPNG ? 'PNG' : isJPEG ? 'JPEG' : 'WebP'}`);

    const extension = isPNG ? 'png' : isJPEG ? 'jpg' : 'webp';
    const contentType = isPNG ? 'image/png' : isJPEG ? 'image/jpeg' : 'image/webp';
    const fileName = `${user.id}/${Date.now()}.${extension}`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('analysis-screenshots')
      .upload(fileName, imageBuffer, {
        contentType: contentType,
        upsert: false,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return new Response(JSON.stringify({ error: 'Erro ao salvar imagem' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Call Lovable AI for real analysis
    console.log('Calling Lovable AI for analysis...');
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are an expert Instagram profile analyzer. Analyze the Instagram profile screenshot and provide scores (0-100) and specific feedback for each category. Be consistent - same profile should get same scores. Provide feedback in PT-BR, EN, and ES.`
          },
          {
            role: 'user',
            content: [
              { 
                type: 'text', 
                text: 'Analyze this Instagram profile screenshot thoroughly. Evaluate: Profile Photo quality, Bio effectiveness, Username memorability, Call-to-Action clarity, Bio Link presence, and Highlights organization. Provide constructive feedback and actionable tips.' 
              },
              { 
                type: 'image_url', 
                image_url: { url: imageBase64 } 
              }
            ]
          }
        ],
        tools: [{
          type: 'function',
          function: {
            name: 'analyze_instagram_profile',
            description: 'Analyze Instagram profile and return structured scores and feedback',
            parameters: {
              type: 'object',
              properties: {
                overallScore: { type: 'number', minimum: 0, maximum: 100 },
                profilePhoto: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    feedback: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'string' },
                        'en': { type: 'string' },
                        'es': { type: 'string' }
                      },
                      required: ['pt-BR', 'en', 'es']
                    },
                    tips: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'array', items: { type: 'string' } },
                        'en': { type: 'array', items: { type: 'string' } },
                        'es': { type: 'array', items: { type: 'string' } }
                      },
                      required: ['pt-BR', 'en', 'es']
                    }
                  },
                  required: ['score', 'feedback', 'tips']
                },
                bio: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    feedback: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'string' },
                        'en': { type: 'string' },
                        'es': { type: 'string' }
                      },
                      required: ['pt-BR', 'en', 'es']
                    },
                    tips: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'array', items: { type: 'string' } },
                        'en': { type: 'array', items: { type: 'string' } },
                        'es': { type: 'array', items: { type: 'string' } }
                      },
                      required: ['pt-BR', 'en', 'es']
                    }
                  },
                  required: ['score', 'feedback', 'tips']
                },
                username: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    feedback: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'string' },
                        'en': { type: 'string' },
                        'es': { type: 'string' }
                      },
                      required: ['pt-BR', 'en', 'es']
                    },
                    tips: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'array', items: { type: 'string' } },
                        'en': { type: 'array', items: { type: 'string' } },
                        'es': { type: 'array', items: { type: 'string' } }
                      },
                      required: ['pt-BR', 'en', 'es']
                    }
                  },
                  required: ['score', 'feedback', 'tips']
                },
                cta: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    feedback: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'string' },
                        'en': { type: 'string' },
                        'es': { type: 'string' }
                      },
                      required: ['pt-BR', 'en', 'es']
                    },
                    tips: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'array', items: { type: 'string' } },
                        'en': { type: 'array', items: { type: 'string' } },
                        'es': { type: 'array', items: { type: 'string' } }
                      },
                      required: ['pt-BR', 'en', 'es']
                    }
                  },
                  required: ['score', 'feedback', 'tips']
                },
                bioLink: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    feedback: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'string' },
                        'en': { type: 'string' },
                        'es': { type: 'string' }
                      },
                      required: ['pt-BR', 'en', 'es']
                    },
                    tips: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'array', items: { type: 'string' } },
                        'en': { type: 'array', items: { type: 'string' } },
                        'es': { type: 'array', items: { type: 'string' } }
                      },
                      required: ['pt-BR', 'en', 'es']
                    }
                  },
                  required: ['score', 'feedback', 'tips']
                },
                highlights: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    feedback: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'string' },
                        'en': { type: 'string' },
                        'es': { type: 'string' }
                      },
                      required: ['pt-BR', 'en', 'es']
                    },
                    tips: {
                      type: 'object',
                      properties: {
                        'pt-BR': { type: 'array', items: { type: 'string' } },
                        'en': { type: 'array', items: { type: 'string' } },
                        'es': { type: 'array', items: { type: 'string' } }
                      },
                      required: ['pt-BR', 'en', 'es']
                    }
                  },
                  required: ['score', 'feedback', 'tips']
                },
                priorities: {
                  type: 'object',
                  properties: {
                    'pt-BR': {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          title: { type: 'string' },
                          description: { type: 'string' },
                          impact: { type: 'string', enum: ['alto', 'médio', 'baixo'] }
                        },
                        required: ['title', 'description', 'impact']
                      }
                    },
                    'en': {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          title: { type: 'string' },
                          description: { type: 'string' },
                          impact: { type: 'string', enum: ['high', 'medium', 'low'] }
                        },
                        required: ['title', 'description', 'impact']
                      }
                    },
                    'es': {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          title: { type: 'string' },
                          description: { type: 'string' },
                          impact: { type: 'string', enum: ['alto', 'medio', 'bajo'] }
                        },
                        required: ['title', 'description', 'impact']
                      }
                    }
                  },
                  required: ['pt-BR', 'en', 'es']
                }
              },
              required: ['overallScore', 'profilePhoto', 'bio', 'username', 'cta', 'bioLink', 'highlights', 'priorities']
            }
          }
        }],
        tool_choice: { type: 'function', function: { name: 'analyze_instagram_profile' } }
      })
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('Lovable AI error:', aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        return new Response(JSON.stringify({ 
          error: 'Limite de requisições excedido. Tente novamente em alguns instantes.' 
        }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      if (aiResponse.status === 402) {
        return new Response(JSON.stringify({ 
          error: 'Créditos insuficientes. Por favor, adicione créditos ao workspace.' 
        }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      throw new Error(`AI analysis failed: ${errorText}`);
    }

    const aiData = await aiResponse.json();
    console.log('AI Response:', JSON.stringify(aiData, null, 2));
    
    const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall?.function?.arguments) {
      throw new Error('No tool call response from AI');
    }
    
    const analysisResult = JSON.parse(toolCall.function.arguments);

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
