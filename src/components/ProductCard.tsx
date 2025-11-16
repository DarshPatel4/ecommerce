import { Card, CardBody, Image, Heading, Text, HStack, Button } from '@chakra-ui/react'
import type { Product } from '../types'
import { useAppDispatch } from '../store/hooks'
import { addItem } from '../features/cart/cartSlice'

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch()
  return (
    <Card>
      <Image src={product.thumbnail} alt={product.title} height="180px" objectFit="cover" />
      <CardBody>
        <Heading size="sm" noOfLines={1}>{product.title}</Heading>
        <HStack justify="space-between" mt={2}>
          <Text fontWeight="bold">${product.price}</Text>
          <Text>⭐ {product.rating}</Text>
        </HStack>
        <Button mt={3} colorScheme="blue" onClick={() => dispatch(addItem(product))}>Add to Cart</Button>
      </CardBody>
    </Card>
  )
}