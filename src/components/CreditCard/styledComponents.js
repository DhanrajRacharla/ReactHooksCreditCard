import styled from 'styled-components'

// Container for the whole app
export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #0f172a;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
  font-family: 'Roboto', sans-serif;
`

// Left side container showing the card
export const CreditCardContainer = styled.div`
  background-color: #ffffff20;
  border-radius: 12px;
  padding: 24px;
  color: white;
  margin-bottom: 32px;
  width: 90%;
  max-width: 400px;
`

// Heading above the card
export const CreditCardHeading = styled.h1`
  color: #ffffff;
  font-size: 24px;
  margin-bottom: 16px;
  text-align: center;
`

// The card itself
export const Creditcard = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  border-radius: 16px;
  padding: 24px;
  height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
`

// Card number text
export const CardNumber = styled.p`
  color: #ffffff;
  font-size: 20px;
  letter-spacing: 2px;
  margin-top: 60px;
  margin-bottom: 20px;
`

// "Cardholder Name" label
export const Para = styled.p`
  color: #cbd5e1;
  font-size: 12px;
  margin-bottom: 4px;
`

// Cardholder name text
export const CardHolderName = styled.p`
  color: #ffffff;
  font-size: 18px;
  text-transform: uppercase;
`

// Right side input container
export const InputsContainer = styled.div`
  background-color: #ffffff10;
  padding: 24px;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
`

// Heading for input section
export const Heading = styled.h1`
  color: #ffffff;
  font-size: 22px;
  margin-bottom: 20px;
`

// Input fields
export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 16px;
  border: none;
  border-radius: 8px;
  background-color: #f1f5f9;
  font-size: 16px;
  outline: none;

  ::placeholder {
    color: #64748b;
  }
`