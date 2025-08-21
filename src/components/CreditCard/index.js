import {useState} from 'react'

import {
  AppContainer,
  CreditCardContainer,
  CreditCardHeading,
  Creditcard,
  CardNumber,
  Para,
  CardHolderName,
  InputsContainer,
  Heading,
  Input,
} from './styledComponents'

const CreditCard = () => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardHolderName, setCardHolderName] = useState('')

  return (
    <AppContainer>
      <CreditCardContainer>
        <CreditCardHeading>CREDIT CARD</CreditCardHeading>
        <Creditcard data-testid="creditCard">
          <CardNumber>{cardNumber}</CardNumber>
          <Para>CARDHOLDER NAME</Para>
          <CardHolderName>{cardHolderName.toUpperCase()}</CardHolderName>
        </Creditcard>
      </CreditCardContainer>
      <InputsContainer>
        <Heading>Payment Method</Heading>
        <Input
          placeholder="Card Number"
          value={cardNumber}
          onChange={e => {
            setCardNumber(e.target.value)
          }}
        />
        <Input
          placeholder="Cardholder Name"
          value={cardHolderName}
          onChange={e => {
            setCardHolderName(e.target.value)
          }}
        />
      </InputsContainer>
    </AppContainer>
  )
}

export default CreditCard