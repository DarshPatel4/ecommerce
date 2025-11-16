import { Box, Flex, HStack, IconButton, Link as CLink, Text, Button, Badge } from '@chakra-ui/react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { logout } from '../features/auth/authSlice'
import { FiShoppingCart } from 'react-icons/fi'

export default function Navbar() {
  const cartCount = useAppSelector(s => s.cart.items.reduce((a, c) => a + c.quantity, 0))
  const isAuth = useAppSelector(s => s.auth.isAuthenticated)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  return (
    <Box borderBottomWidth="1px" px={4} py={3} bg="white" position="sticky" top={0} zIndex={10}>
      <Flex align="center" justify="space-between">
        <HStack spacing={6}>
          <CLink as={Link} to="/">
            <Text fontWeight="bold" fontSize="lg">Shop</Text>
          </CLink>
          <CLink as={Link} to="/">Home</CLink>
          <CLink as={Link} to="/checkout">Checkout</CLink>
        </HStack>
        <HStack spacing={4}>
          <IconButton aria-label="Cart" icon={<FiShoppingCart />} onClick={() => navigate('/checkout')} />
          <Badge colorScheme="purple">{cartCount}</Badge>
          {isAuth ? (
            <Button size="sm" onClick={() => dispatch(logout())}>Logout</Button>
          ) : (
            <Button size="sm" onClick={() => navigate('/login')}>Login</Button>
          )}
        </HStack>
      </Flex>
    </Box>
  )
}