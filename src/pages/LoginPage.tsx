import { Box, Button, Container, FormControl, FormLabel, Heading, Input, Text, useToast } from '@chakra-ui/react'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { login } from '../features/auth/authSlice'
import { useNavigate, useLocation } from 'react-router-dom'

export default function LoginPage() {
  const [username, setUsername] = useState('darsh')
  const [password, setPassword] = useState('12345')
  const dispatch = useAppDispatch()
  const { loading, error } = useAppSelector(s => s.auth)
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation() as any
  const from = location.state?.from?.pathname || '/'

  const onSubmit = async () => {
    const res = await dispatch(login({ username, password }))
    if (login.fulfilled.match(res)) {
      navigate(from, { replace: true })
    } else {
      toast({ title: 'Login failed', description: error || 'Invalid credentials', status: 'error' })
    }
  }

  return (
    <Container maxW="md" py={12}>
      <Heading mb={6}>Login</Heading>
      <Box>
        <FormControl mb={4} isRequired>
          <FormLabel>Username</FormLabel>
          <Input value={username} onChange={e => setUsername(e.target.value)} placeholder="kminchelle" />
        </FormControl>
        <FormControl mb={6} isRequired>
          <FormLabel>Password</FormLabel>
          <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="0lelplR" />
        </FormControl>
        <Button colorScheme="blue" isLoading={loading} onClick={onSubmit}>Login</Button>
        {error && <Text mt={3} color="red.500">{error}</Text>}
      </Box>
    </Container>
  )
}