# UFKPI Hotsite

Hotsite profissional para venda do produto UFKPI - Sistema de KPIs integrado ao Protheus.

## 🚀 Tecnologias

- Angular 19
- Tailwind CSS
- TypeScript
- SCSS

## 📦 Instalação

```bash
npm install
```

## 🏃 Executar

```bash
npm start
```

Acesse: http://localhost:4200

## 🏗️ Build para Produção

```bash
npm run build
```

Os arquivos estarão em `dist/ufkpi-hotsite/browser/`

## 🎨 Características

- Design moderno e responsivo
- Animações suaves
- Seções otimizadas para conversão
- Integração com WhatsApp para contato
- Performance otimizada

## 📝 Personalização

### Alterar número do WhatsApp

Edite o arquivo `src/app/app.component.ts` na função `openContact()`:

```typescript
openContact() {
  window.open('https://wa.me/SEU_NUMERO?text=Olá! Gostaria de saber mais sobre o UFKPI', '_blank');
}
```

### Alterar cores

Edite o arquivo `tailwind.config.js`:

```javascript
colors: {
  primary: '#2563eb',  // Cor principal
  secondary: '#1e40af', // Cor secundária
}
```

## 📱 Seções do Hotsite

1. **Hero** - Apresentação principal com CTA
2. **Recursos** - 6 principais funcionalidades
3. **Indicadores** - Exemplos de KPIs disponíveis
4. **Benefícios** - Vantagens do produto
5. **CTA Final** - Chamada para ação
6. **Footer** - Informações da empresa
