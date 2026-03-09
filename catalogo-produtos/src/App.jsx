import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import styled from '@emotion/styled';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Notebook Dell',
    description: 'Notebook com processador Intel i7, 16GB RAM',
    price: 3500.00
  },
  {
    id: 2,
    name: 'Mouse Logitech',
    description: 'Mouse sem fio com sensor óptico',
    price: 150.00
  },
  {
    id: 3,
    name: 'Teclado Mecânico',
    description: 'Teclado mecânico RGB com switches blue',
    price: 450.00
  }
];

const Card = styled.div`
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 24px;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.15);
  }
`;

const ProductTitle = styled.h3`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 8px;
`;

const ProductDescription = styled.p`
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 16px;
  line-height: 1.5;
`;

const ProductFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Price = styled.span`
  font-size: 24px;
  font-weight: bold;
  color: #10b981;
`;

const RemoveButton = styled.button`
  background-color: #ef4444;
  color: white;
  padding: 8px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: #dc2626;
  }

  &:active {
    transform: scale(0.95);
  }
`;

function ProductCard({ product, onRemove }) {
  return (
    <Card>
      <ProductTitle>{product.name}</ProductTitle>
      <ProductDescription>{product.description}</ProductDescription>
      <ProductFooter>
        <Price>R$ {product.price.toFixed(2)}</Price>
        <RemoveButton onClick={() => onRemove(product.id)} title="Remover produto">
          <Trash2 size={20} />
        </RemoveButton>
      </ProductFooter>
    </Card>
  );
}

const FormContainer = styled.div`
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 32px;
`;

const FormTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const FormFields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 4px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  resize: none;
  font-family: inherit;
  transition: all 0.2s ease;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background-color: #3b82f6;
  color: white;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 16px;

  &:hover {
    background-color: #2563eb;
  }

  &:active {
    transform: scale(0.98);
  }
`;

function AddProductForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: ''
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.description || !formData.price) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price)
    };

    onAdd(newProduct);
    setFormData({ name: '', description: '', price: '' });
  };

  return (
    <FormContainer>
      <FormTitle>
        <Plus size={24} />
        Adicionar Novo Produto
      </FormTitle>
      
      <FormFields>
        <FormGroup>
          <Label>Nome do Produto</Label>
          <Input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ex: Playstation 5 Pro Sony 2TB"
          />
        </FormGroup>

        <FormGroup>
          <Label>Descrição</Label>
          <TextArea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Ex: Console de última geração com gráficos avançados da Sony"
            rows="3"
          />
        </FormGroup>

        <FormGroup>
          <Label>Preço (R$)</Label>
          <Input
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            placeholder="Ex: 5000.00"
          />
        </FormGroup>

        <SubmitButton onClick={handleSubmit}>
          <Plus size={20} />
          Adicionar Produto
        </SubmitButton>
      </FormFields>
    </FormContainer>
  );
}

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(to bottom right, #eff6ff, #e0e7ff);
  padding: 32px 16px;
`;

const ContentWrapper = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 32px;
`;

const MainTitle = styled.h1`
  font-size: 36px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 16px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 16px;
`;

const EmptyState = styled.div`
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 48px;
  text-align: center;
`;

const EmptyStateText = styled.p`
  color: #6b7280;
  font-size: 18px;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const handleRemoveProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
  };

  return (
    <AppContainer>
      <ContentWrapper>
        <Header>
          <MainTitle>📦 Catálogo de Produtos</MainTitle>
          <Subtitle>Gerencie seus produtos de forma simples e eficiente</Subtitle>
        </Header>

        <AddProductForm onAdd={handleAddProduct} />

        <SectionTitle>Produtos Cadastrados ({products.length})</SectionTitle>

        {products.length === 0 ? (
          <EmptyState>
            <EmptyStateText>
              Nenhum produto cadastrado. Adicione o primeiro produto acima!
            </EmptyStateText>
          </EmptyState>
        ) : (
          <ProductGrid>
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onRemove={handleRemoveProduct}
              />
            ))}
          </ProductGrid>
        )}
      </ContentWrapper>
    </AppContainer>
  );
}