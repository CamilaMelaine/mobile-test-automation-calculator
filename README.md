# Mobile Test Automation - Calculadora Android

Projeto de automação de testes mobile utilizando **Appium** e **WebdriverIO**, desenvolvido como estudo prático e peça de portfólio em QA.

## Objetivo

Automatizar um cenário funcional simples (soma de dois números) no aplicativo nativo de Calculadora do Android, validando o resultado exibido na tela.

## 🛠️ Tecnologias utilizadas

- **Appium** – automação de aplicativos mobile nativos
- **WebdriverIO** – framework de testes E2E
- **TypeScript** – linguagem dos testes
- **Mocha** – framework de execução dos testes
- **UiAutomator2** – driver de automação para Android
- **Appium Inspector** – ferramenta para inspeção de elementos da interface

## Caso de teste automatizado

**Cenário:** Somar 2 + 3 na calculadora e validar que o resultado exibido é 5.

**Passos:**
1. Clicar no botão "2"
2. Clicar no botão "+"
3. Clicar no botão "3"
4. Clicar no botão "="
5. Validar que o resultado exibido é "5"

## Pré-requisitos

- Node.js
- Java JDK
- Android Studio (com um emulador Android configurado)
- Appium e driver UiAutomator2 instalados

## ▶️ Como executar

1. Clone o repositório:
```
git clone https://github.com/CamilaMelaine/mobile-test-automation-calculator.git
cd mobile-test-automation-calculator
```

2. Instale as dependências:
```
npm install
```

3. Abra um emulador Android (ex: Pixel 5) pelo Android Studio.

4. Execute os testes:
```
npm run wdio
```

## Sobre o projeto

Este projeto faz parte de uma trilha de estudos em automação de testes mobile, evoluindo de um cenário simples (app nativo de calculadora) para cenários mais complexos em aplicativos reais, como parte de um portfólio de QA.

---

Desenvolvido por **Camila Melaine** como parte de estudos práticos em Automação de Testes.
