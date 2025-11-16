import { Container, Grid, GridItem, HStack, Select, Spinner, Text, Button } from '@chakra-ui/react'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchCategories, fetchProducts, setCategory, setPage } from '../features/products/productsSlice'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const dispatch = useAppDispatch()
  const { items, categories, selectedCategory, page, limit, total, loading, error } = useAppSelector(s => s.products)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchProducts({ category: selectedCategory, page, limit }))
  }, [dispatch, selectedCategory, page, limit])

  const totalPages = Math.max(1, Math.ceil(total / limit))

  return (
    <Container maxW="6xl" py={6}>
      <HStack justify="space-between" mb={4}>
        <Select value={selectedCategory} onChange={e => dispatch(setCategory(e.target.value))} maxW="250px">
          <option value="all">All</option>
          {categories.map(c => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </Select>
        <HStack>
          <Button onClick={() => dispatch(setPage(Math.max(1, page - 1)))} isDisabled={page === 1}>Prev</Button>
          <Text>{page} / {totalPages}</Text>
          <Button onClick={() => dispatch(setPage(Math.min(totalPages, page + 1)))} isDisabled={page >= totalPages}>Next</Button>
        </HStack>
      </HStack>
      {loading && <Spinner />}
      {error && <Text color="red.500">{error}</Text>}
      <Grid templateColumns="repeat(4, 1fr)" gap={4}>
        {items.map(p => (
          <GridItem key={p.id}>
            <ProductCard product={p} />
          </GridItem>
        ))}
      </Grid>
    </Container>
  )
}