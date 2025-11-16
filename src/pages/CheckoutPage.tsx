import { Container, Heading, Table, Thead, Tbody, Tr, Th, Td, Image, HStack, Button, Text, useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearCart, removeItem, updateQuantity } from '../features/cart/cartSlice'

export default function CheckoutPage() {
  const { items } = useAppSelector(s => s.cart)
  const dispatch = useAppDispatch()
  const toast = useToast()
  const subtotal = items.reduce((a, c) => a + c.price * c.quantity, 0)

  const placeOrder = () => {
    dispatch(clearCart())
    toast({ title: 'Order placed', description: 'Thank you for your purchase', status: 'success' })
  }

  return (
    <Container maxW="6xl" py={8}>
      <Heading mb={6}>Checkout</Heading>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Product</Th>
            <Th>Price</Th>
            <Th>Qty</Th>
            <Th>Subtotal</Th>
            <Th></Th>
          </Tr>
        </Thead>
        <Tbody>
          {items.map(i => (
            <Tr key={i.id}>
              <Td>
                <HStack>
                  <Image src={i.thumbnail} alt={i.title} boxSize="60px" objectFit="cover" />
                  <Text>{i.title}</Text>
                </HStack>
              </Td>
              <Td>${i.price}</Td>
              <Td>
                <HStack>
                  <Button size="sm" onClick={() => dispatch(updateQuantity({ id: i.id, quantity: i.quantity - 1 }))}>-</Button>
                  <Text>{i.quantity}</Text>
                  <Button size="sm" onClick={() => dispatch(updateQuantity({ id: i.id, quantity: i.quantity + 1 }))}>+</Button>
                </HStack>
              </Td>
              <Td>${(i.price * i.quantity).toFixed(2)}</Td>
              <Td><Button size="sm" colorScheme="red" onClick={() => dispatch(removeItem(i.id))}>Remove</Button></Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
      <HStack justify="space-between" mt={6}>
        <Text fontSize="xl" fontWeight="bold">Total: ${subtotal.toFixed(2)}</Text>
        <Button colorScheme="green" onClick={placeOrder} isDisabled={items.length === 0}>Place Order</Button>
      </HStack>
    </Container>
  )
}