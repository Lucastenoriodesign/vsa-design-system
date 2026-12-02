# Mesaí · Ficha da Google Play (rascunho para o Lucas revisar)

## Dados do app
- Nome do app (até 30): **Mesaí: onde comer em Maceió**
- Pacote: `com.mesaiapp.app`
- Categoria: **Comidas e bebidas**
- Tags sugeridas: Guias de restaurantes, Comida local
- Contato: beyonddesign.empresa@gmail.com
- Política de privacidade: https://lucastenoriodesign.github.io/vsa-design-system/privacidade.html
- Anúncios: **não contém**
- Preço: **gratuito**

## Descrição curta (até 80)
Restaurantes, lanchonetes e cafés para comer no local na parte alta de Maceió.

## Descrição completa (até 4000)
O Mesaí é o guia de onde comer bem, sentado à mesa, na parte alta de Maceió.

Não é delivery: é para você descobrir lugares, ir, sentar e aproveitar. Restaurantes, hamburguerias, pizzarias, lanchonetes, pastelarias, cafeterias, padarias e açaíterias da Cidade Universitária, Graciliano Ramos, Antares, Tabuleiro do Martins, Clima Bom, Serraria, Benedito Bentes e arredores.

O QUE VOCÊ ENCONTRA
• Lugares com endereço, horário de funcionamento e como chegar
• Filtro "Aberto agora" e "Perto de mim"
• Mapa com os lugares da região
• Busca por nome, tipo de comida ou rua
• Categorias: restaurante, hamburgueria, pizzaria, lanchonete, pastelaria, cafeteria e padaria, açaíteria
• "Surpreenda-me" para quando bater a dúvida de onde ir

COMUNIDADE
• Conte como foi sua refeição, dê dicas e elogios
• Veja o que a galera da parte alta anda falando dos lugares

SALVE E VÁ
• Salve seus lugares favoritos
• Abra a rota direto no seu app de mapas

Cada lugar no Mesaí é conferido antes de entrar no app. Conhece um lugar que deveria estar aqui? Sugira pelo próprio app.

## Classificação indicativa (questionário IARC)
- Violência, sexo, linguagem, drogas: não
- Interação entre usuários: **sim** (comentários na comunidade, com filtro automático de palavras)
- Compartilha localização com outros usuários: não
- Compras digitais: não (enquanto não houver cobrança pela Play)

## Segurança dos dados (formulário Data safety)
Dados coletados (todos criptografados em trânsito; usuário pode pedir exclusão; exclusão de conta dentro do app em Perfil):
| Dado | Coletado | Compartilhado | Finalidade | Obrigatório |
|---|---|---|---|---|
| E-mail | sim | não | Gerenciamento da conta | Opcional (só para quem cria conta) |
| Nome / apelido | sim | não | Conta, comunidade | Opcional |
| Foto de perfil | sim | não | Conta, comunidade | Opcional |
| Comentários (conteúdo gerado pelo usuário) | sim | não | Funcionalidade do app | Opcional |
| Localização | **não coletada**: usada só no aparelho para "Perto de mim" (native.js), não vai ao servidor | não | — | — |

- Link de exclusão de conta exigido pela Play: precisa de uma página pública explicando como excluir (pode ser seção em privacidade.html). **A fazer.**

## Imagens (nesta pasta)
- `icone-512.png` — ícone 512×512
- `destaque-1024x500.png` — imagem de destaque
- `capturas/` — 5 capturas 1080×1920 (boas-vindas, início, lugar, buscar, comunidade)
- Atenção: as capturas mostram fotos dos lugares. Confirme que tem permissão de usar essas fotos também na loja; se não, refaço as capturas com telas sem foto.

## Antes de enviar
- [ ] Conta do Play Console como empresa (Lucas)
- [ ] Chave de assinatura (`mesai-release.jks` + senha) para gerar o .aab
- [ ] Decidir a tela de Oferta especial: a Play não aceita oferecer assinatura fora do Google Play Billing. Sugestão: trocar por "em breve" no app Android até ter cobrança pela Play.
- [ ] Página pública de exclusão de conta
