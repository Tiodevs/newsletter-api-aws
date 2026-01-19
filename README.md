# Serviço de Newsletter Serverless

Este é um projeto de exemplo de um serviço de newsletter totalmente serverless, desenvolvido com o Serverless Framework e implantado na AWS. O projeto demonstra uma arquitetura escalável para gerenciamento de inscrições em newsletters, utilizando filas SQS para processamento assíncrono, workers para envio de emails e armazenamento de logs no S3.

## 🚀 Funcionalidades

- **API de Inscrição**: Endpoint HTTP para receber inscrições de usuários
- **Processamento Assíncrono**: Utiliza Amazon SQS para enfileirar inscrições
- **Envio de Emails**: Worker que processa a fila e envia emails de confirmação usando Resend
- **Logs de Auditoria**: Armazenamento de logs de processamento no Amazon S3
- **Desenvolvimento Local**: Suporte completo para desenvolvimento e testes locais

## 🏗️ Arquitetura

O projeto segue uma arquitetura serverless orientada a eventos:

1. **API Gateway + Lambda**: Recebe requisições HTTP de inscrição
2. **SQS Queue**: Armazena mensagens de inscrição para processamento assíncrono
3. **Worker Lambda**: Processa mensagens da fila, envia emails e salva logs
4. **S3 Bucket**: Armazenamento de logs de auditoria

```
Requisição HTTP → API Gateway → Lambda (API) → SQS → Lambda (Worker) → Resend API + S3
```

## 🛠️ Tecnologias Utilizadas

- **Runtime**: Node.js 20.x
- **Framework**: Serverless Framework v4
- **Cloud Provider**: AWS (Lambda, API Gateway, SQS, S3)
- **Bibliotecas**:
  - `@aws-sdk/client-sqs`: Cliente SQS
  - `@aws-sdk/client-s3`: Cliente S3
  - `resend`: Serviço de envio de emails
  - `serverless-http`: Integração Express.js com Lambda
- **Ferramentas de Desenvolvimento**:
  - `serverless-offline`: Emulação local de Lambda
  - `serverless-offline-sqs`: Emulação local de SQS
  - `serverless-s3-local`: Emulação local de S3

## 📋 Pré-requisitos

- Node.js 20.x ou superior
- NPM ou Yarn
- Conta AWS com permissões para Lambda, SQS, S3 e API Gateway
- Chave API do Resend para envio de emails

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd newsletter
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o .env com suas chaves API
```

## 🏃‍♂️ Desenvolvimento Local

Para desenvolver e testar localmente:

1. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Isso iniciará:
- Servidor HTTP local na porta 3000
- Emulador SQS local na porta 9324
- Emulador S3 local

2. Teste a API:
```bash
curl -X POST http://localhost:3000/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@example.com"}'
```

## 🚀 Implantação

Para implantar na AWS:

1. Configure suas credenciais AWS:
```bash
aws configure
```

2. Implante o serviço:
```bash
serverless deploy
```

Após a implantação, você verá o endpoint da API no output do comando.

## 📡 Endpoints da API

### POST /subscribe

Inscreve um email na newsletter.

**Corpo da Requisição:**
```json
{
  "email": "usuario@example.com"
}
```

**Resposta de Sucesso:**
```json
{
  "message": "Subscription request queued successfully"
}
```

**Códigos de Status:**
- `200`: Inscrição enfileirada com sucesso
- `400`: Email não fornecido
- `500`: Erro interno do servidor

## 🧪 Testes

Execute os testes:
```bash
npm test
```

Para testes de integração com a AWS, certifique-se de que as credenciais estão configuradas.

## 📁 Estrutura do Projeto

```
newsletter/
├── src/
│   ├── controllers/
│   │   └── subscriptionController.js  # Controlador da API
│   ├── services/
│   │   ├── queueService.js           # Serviço SQS
│   │   ├── emailService.js           # Serviço de email
│   │   └── storageService.js         # Serviço S3
│   └── workers/
│       └── emailWorker.js            # Worker de processamento
├── handler.js                        # Handler principal da Lambda
├── serverless.yml                    # Configuração Serverless
├── package.json                      # Dependências
└── README.md                         # Esta documentação
```

## 🔒 Segurança

- A API é pública por padrão. Para produção, configure autorizadores no API Gateway
- As chaves API são armazenadas em variáveis de ambiente
- Logs de auditoria são armazenados no S3 com criptografia

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é distribuído sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido como projeto de portfólio por [Seu Nome]. Este projeto demonstra habilidades em:

- Desenvolvimento serverless com AWS
- Arquitetura orientada a eventos
- Processamento assíncrono com filas
- Integração com serviços de terceiros (Resend)
- Desenvolvimento full-stack com Node.js
- Boas práticas de DevOps e CI/CD

Para mais projetos, visite [seu-portfolio.com](https://seu-portfolio.com).
