// Lista de times do soundboard.
//
// Para adicionar um time, copie uma linha e troque os dados:
//   nome   - nome que aparece na tela
//   sigla  - 3 letras que aparecem no botão
//   lugar  - cidade/estado ou país
//   grupo  - "Nordeste", "Sudeste", "Sul", "Norte e Centro-Oeste" ou "Mundo"
//   cores  - 3 cores do botão: [anel de fora, anel do meio, centro]
//   videos - IDs do YouTube. Se o primeiro falhar, o app tenta o seguinte.
//            O ID é o que vem depois de "v=" no link:
//            youtube.com/watch?v=Sx86-18V3m8  ->  "Sx86-18V3m8"

const TIMES = [
  // Nordeste
  { nome: "Fortaleza", sigla: "FOR", lugar: "Fortaleza, CE", grupo: "Nordeste", cores: ["#0B3FA0", "#FFFFFF", "#D3172E"], videos: ["BHSAxofET5I", "PMVgpPJse38", "Pw55OPye0Xw"] },
  { nome: "Ceará", sigla: "CEA", lugar: "Fortaleza, CE", grupo: "Nordeste", cores: ["#111111", "#FFFFFF", "#111111"], videos: ["9lWANKBSMN4", "4guBOh-knJs", "xNpMEyFQcZM"] },
  { nome: "Ferroviário", sigla: "FER", lugar: "Fortaleza, CE", grupo: "Nordeste", cores: ["#C8102E", "#111111", "#FFFFFF"], videos: ["Tn_QHFuf8fo", "Hec3Q8AAdJE"] },
  { nome: "Bahia", sigla: "BAH", lugar: "Salvador, BA", grupo: "Nordeste", cores: ["#0057B8", "#FFFFFF", "#D71920"], videos: ["EOqAvgBswa8", "J2MPxIQZsn4", "vad2jeANrDA"] },
  { nome: "Vitória", sigla: "VIT", lugar: "Salvador, BA", grupo: "Nordeste", cores: ["#D6001C", "#111111", "#D6001C"], videos: ["m16wi520JUM", "aDC2Kop16Rk", "rd5DBlghRuU"] },
  { nome: "Sport", sigla: "SPT", lugar: "Recife, PE", grupo: "Nordeste", cores: ["#111111", "#D50A1E", "#F6C500"], videos: ["zc3kDoRTLEQ", "PVcqbeerC8k", "7OnOgBW1uFo"] },
  { nome: "Santa Cruz", sigla: "STA", lugar: "Recife, PE", grupo: "Nordeste", cores: ["#D50A1E", "#FFFFFF", "#111111"], videos: ["miGcVQukZWU", "WDeJZrGvUlc"] },
  { nome: "Náutico", sigla: "NAU", lugar: "Recife, PE", grupo: "Nordeste", cores: ["#D8142A", "#FFFFFF", "#D8142A"], videos: ["GEdHaf3rPNs", "tarGPiHDvNU", "F1o9TU4tH-w"] },
  { nome: "América-RN", sigla: "AME", lugar: "Natal, RN", grupo: "Nordeste", cores: ["#D3122A", "#FFFFFF", "#D3122A"], videos: ["m9pfnYkxd_A", "pdl3r8Vs2HU", "9a-ivIBo5dk"] },
  { nome: "ABC", sigla: "ABC", lugar: "Natal, RN", grupo: "Nordeste", cores: ["#FFFFFF", "#111111", "#FFFFFF"], videos: ["0tUJOcegP_w", "bcA4CYdPYx4"] },

  // Sudeste
  { nome: "Flamengo", sigla: "FLA", lugar: "Rio de Janeiro, RJ", grupo: "Sudeste", cores: ["#C4161C", "#111111", "#C4161C"], videos: ["-hl-UJe0qDo", "Sx86-18V3m8", "vpdFip3Es0o"] },
  { nome: "Vasco", sigla: "VAS", lugar: "Rio de Janeiro, RJ", grupo: "Sudeste", cores: ["#111111", "#FFFFFF", "#111111"], videos: ["wjWig2aKcdE", "RS4ZzYjFZcE", "_AKEvOgG4aA"] },
  { nome: "Fluminense", sigla: "FLU", lugar: "Rio de Janeiro, RJ", grupo: "Sudeste", cores: ["#8A1538", "#FFFFFF", "#00613C"], videos: ["N6CCWxR8ugo", "S9Um3d8pRZE", "yDDQ-aJMpsE"] },
  { nome: "Botafogo", sigla: "BOT", lugar: "Rio de Janeiro, RJ", grupo: "Sudeste", cores: ["#111111", "#FFFFFF", "#111111"], videos: ["UPpdo9nmBj0", "n9eubiXerB8", "3u-ad_h821g"] },
  { nome: "Corinthians", sigla: "COR", lugar: "São Paulo, SP", grupo: "Sudeste", cores: ["#FFFFFF", "#111111", "#FFFFFF"], videos: ["vy9yyMN5HSA", "9cIWcoQONfk", "g6M8oJq-dEA"] },
  { nome: "Palmeiras", sigla: "PAL", lugar: "São Paulo, SP", grupo: "Sudeste", cores: ["#006437", "#FFFFFF", "#006437"], videos: ["I-urzd8FUQ4", "DiKvx0gRfaQ", "GTu4TseTSPk"] },
  { nome: "São Paulo", sigla: "SAO", lugar: "São Paulo, SP", grupo: "Sudeste", cores: ["#E30613", "#FFFFFF", "#111111"], videos: ["b3-6QYU2Djc", "CI2Nz_3gSNI", "DLQ_ee7Mo1E"] },
  { nome: "Santos", sigla: "SAN", lugar: "Santos, SP", grupo: "Sudeste", cores: ["#FFFFFF", "#111111", "#FFFFFF"], videos: ["QXs6kGLVL_0", "Q9bh8lrT0PE", "bf2GI2MUUZs"] },
  { nome: "Portuguesa", sigla: "POR", lugar: "São Paulo, SP", grupo: "Sudeste", cores: ["#D2122E", "#FFFFFF", "#006B3F"], videos: ["xssz5zLYc_w", "i8oQsQbLbW8"] },
  { nome: "Guarani", sigla: "GUA", lugar: "Campinas, SP", grupo: "Sudeste", cores: ["#00703C", "#FFFFFF", "#00703C"], videos: ["6QwT7NsCN6A", "0LxO3Cu7GmI"] },
  { nome: "Ponte Preta", sigla: "PON", lugar: "Campinas, SP", grupo: "Sudeste", cores: ["#111111", "#FFFFFF", "#111111"], videos: ["jzxV-j-ADtw", "qJJ7YXcTEoE"] },
  { nome: "Atlético-MG", sigla: "CAM", lugar: "Belo Horizonte, MG", grupo: "Sudeste", cores: ["#111111", "#FFFFFF", "#111111"], videos: ["VV3SvZiNeMM", "1H1Hp2qHBwk", "1AdjNfRmz14"] },
  { nome: "Cruzeiro", sigla: "CRU", lugar: "Belo Horizonte, MG", grupo: "Sudeste", cores: ["#0A3A9B", "#FFFFFF", "#0A3A9B"], videos: ["aeJzEJ8pcXg", "lgHUnIl3K6U", "RJI2cYc5PAo"] },

  // Sul
  { nome: "Grêmio", sigla: "GRE", lugar: "Porto Alegre, RS", grupo: "Sul", cores: ["#0D80BF", "#111111", "#FFFFFF"], videos: ["bB6F7VIhVUY", "63alIv2II1M", "-4tYjOAynU0"] },
  { nome: "Internacional", sigla: "INT", lugar: "Porto Alegre, RS", grupo: "Sul", cores: ["#D5001C", "#FFFFFF", "#D5001C"], videos: ["AoLFJxM3deg", "acJJe6x3dFQ", "iVWGUAQf12c"] },
  { nome: "Juventude", sigla: "ECJ", lugar: "Caxias do Sul, RS", grupo: "Sul", cores: ["#00843D", "#FFFFFF", "#00843D"], videos: ["9qplS6qLga4", "yuSxwQ8FJng"] },
  { nome: "Athletico-PR", sigla: "CAP", lugar: "Curitiba, PR", grupo: "Sul", cores: ["#C8102E", "#111111", "#C8102E"], videos: ["18SOGPPM_Jk", "sZO83f4zDII", "35AcbfzqLDE"] },
  { nome: "Coritiba", sigla: "CFC", lugar: "Curitiba, PR", grupo: "Sul", cores: ["#FFFFFF", "#00544D", "#FFFFFF"], videos: ["2ONMReOzkLw", "8O2BHCJrZs8"] },
  { nome: "Chapecoense", sigla: "CHA", lugar: "Chapecó, SC", grupo: "Sul", cores: ["#00913F", "#FFFFFF", "#00913F"], videos: ["mQrwjRyiWZ8", "dlu5EhVCNsc"] },
  { nome: "Avaí", sigla: "AVA", lugar: "Florianópolis, SC", grupo: "Sul", cores: ["#0067B1", "#FFFFFF", "#0067B1"], videos: ["8Kq4jGD0SnU", "QtPwQKg4aF0"] },

  // Norte e Centro-Oeste
  { nome: "Remo", sigla: "REM", lugar: "Belém, PA", grupo: "Norte e Centro-Oeste", cores: ["#0B1F4B", "#FFFFFF", "#0B1F4B"], videos: ["kkmx1o3toZc", "9-KnVMB4CoE", "8vd8Q6SyreI"] },
  { nome: "Paysandu", sigla: "PAY", lugar: "Belém, PA", grupo: "Norte e Centro-Oeste", cores: ["#3FA9E0", "#FFFFFF", "#3FA9E0"], videos: ["fDiJzHAy6W8", "qlWY23rPe0w"] },
  { nome: "Goiás", sigla: "GOI", lugar: "Goiânia, GO", grupo: "Norte e Centro-Oeste", cores: ["#00753E", "#FFFFFF", "#00753E"], videos: ["7Ic221uVIJU", "d0pZfI-avuE", "q5JsiHGGTow"] },

  // Mundo
  { nome: "Boca Juniors", sigla: "BOC", lugar: "Argentina", grupo: "Mundo", cores: ["#0A2D6E", "#F9C80E", "#0A2D6E"], videos: ["ayaIHtNkWuw", "pf6-Wc9hhQA", "pZd5De9VrzE"] },
  { nome: "River Plate", sigla: "RIV", lugar: "Argentina", grupo: "Mundo", cores: ["#FFFFFF", "#D81E2C", "#FFFFFF"], videos: ["8fjgv1uVqhM", "ATEW3BrZIA8", "BAibrYH4I2s"] },
  { nome: "Benfica", sigla: "BEN", lugar: "Portugal", grupo: "Mundo", cores: ["#E20E1B", "#FFFFFF", "#E20E1B"], videos: ["BIN2cZ5P-MU", "Sz_-Le9XE14", "hAqKlyxex5w"] },
  { nome: "Porto", sigla: "FCP", lugar: "Portugal", grupo: "Mundo", cores: ["#0055A5", "#FFFFFF", "#0055A5"], videos: ["qzdaGmMIE-w", "LX-BvWDaCC4", "5w6yTYbDzPA"] },
  { nome: "Sporting", sigla: "SCP", lugar: "Portugal", grupo: "Mundo", cores: ["#008057", "#FFFFFF", "#008057"], videos: ["CKThDImMq3o", "GBtd_W6n5pQ"] },
  { nome: "Real Madrid", sigla: "RMA", lugar: "Espanha", grupo: "Mundo", cores: ["#FFFFFF", "#D9B44A", "#FFFFFF"], videos: ["Yc-7IQqcqeM", "DCI1ZuAECQY", "AB_xNo-1H-U"] },
  { nome: "Barcelona", sigla: "BAR", lugar: "Espanha", grupo: "Mundo", cores: ["#A50044", "#004D98", "#EDBB00"], videos: ["9JdugskAcS0", "g1a-JJIydO8", "v9mlvmUO4cg"] },
  { nome: "Liverpool", sigla: "LIV", lugar: "Inglaterra", grupo: "Mundo", cores: ["#C8102E", "#FFFFFF", "#C8102E"], videos: ["Go-jJlGd1so", "8WIdr9yGuxc"] },
  { nome: "Manchester United", sigla: "MUN", lugar: "Inglaterra", grupo: "Mundo", cores: ["#DA291C", "#111111", "#FBE122"], videos: ["10dJEJEisaE", "JuRD8gSdmps", "RUCn4w-S2KM"] },
  { nome: "Manchester City", sigla: "MCI", lugar: "Inglaterra", grupo: "Mundo", cores: ["#6CABDD", "#FFFFFF", "#6CABDD"], videos: ["b5EtnfTs3dg", "WszLNmgjTVc"] },
  { nome: "Chelsea", sigla: "CHE", lugar: "Inglaterra", grupo: "Mundo", cores: ["#034694", "#FFFFFF", "#034694"], videos: ["V02OibHkdCE", "uchOo5HU95s"] },
  { nome: "Celtic", sigla: "CEL", lugar: "Escócia", grupo: "Mundo", cores: ["#FFFFFF", "#018749", "#FFFFFF"], videos: ["sgCMA5AatLA", "dGY2_KyHpHg"] },
  { nome: "Milan", sigla: "MIL", lugar: "Itália", grupo: "Mundo", cores: ["#D0102B", "#111111", "#D0102B"], videos: ["ou0nbWw00U8", "82_yTECtTbQ"] },
  { nome: "Inter de Milão", sigla: "IMI", lugar: "Itália", grupo: "Mundo", cores: ["#0A51A1", "#111111", "#0A51A1"], videos: ["0hF0U4HS2AA", "oFw-rfvoexo"] },
  { nome: "Juventus", sigla: "JUV", lugar: "Itália", grupo: "Mundo", cores: ["#111111", "#FFFFFF", "#111111"], videos: ["pUhTfi-rtEo", "jgdfJiy98cY", "U9yPVNfSZ3E"] },
  { nome: "Roma", sigla: "ROM", lugar: "Itália", grupo: "Mundo", cores: ["#8E1F2F", "#F0BC42", "#8E1F2F"], videos: ["th68BkW81qk", "45if6jkpMPI"] },
  { nome: "Napoli", sigla: "NAP", lugar: "Itália", grupo: "Mundo", cores: ["#12A0D7", "#FFFFFF", "#12A0D7"], videos: ["WvY7SeJ5CB4", "HQ89B1C0lYA"] },
  { nome: "Bayern", sigla: "FCB", lugar: "Alemanha", grupo: "Mundo", cores: ["#DC052D", "#FFFFFF", "#0066B2"], videos: ["o5XqRGQ8vng", "w6Uh7n37tFY"] },
  { nome: "Borussia Dortmund", sigla: "BVB", lugar: "Alemanha", grupo: "Mundo", cores: ["#FDE100", "#111111", "#FDE100"], videos: ["d0GSRZ7BB90", "LpMHjzkO35M"] },
  { nome: "PSG", sigla: "PSG", lugar: "França", grupo: "Mundo", cores: ["#004170", "#DA291C", "#FFFFFF"], videos: ["kXDvDm23Jn4", "fFlOx8JqAOo", "2uSWbsXu-L8"] },
];
