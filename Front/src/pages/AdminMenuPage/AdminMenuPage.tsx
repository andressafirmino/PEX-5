import axios from 'axios';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import { useAuth } from '../../context/auth';
import type {
  AdminMenuItemType,
  AdminMenuType,
  ProductCategory,
  ProductVisibilityUpdate,
} from '../../protocols';
import { createEmptyMenu, PRODUCT_CATEGORY_OPTIONS } from '../../protocols';
import { productsService } from '../../services';
import AdminCategorySection from './AdminCategorySection';
import {
  Actions,
  EmptyCategory,
  Message,
  NavLinks,
  PageContainer,
  Panel,
  SaveButton,
  SecondaryButton,
  Subtitle,
  TextLink,
  Title,
} from './style';
import { flattenMenu, getErrorMessage } from './utils';

export default function AdminMenuPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [menu, setMenu] = useState<AdminMenuType>(createEmptyMenu<AdminMenuItemType>());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAuthError = useCallback(
    (err: unknown) => {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return true;
      }
      return false;
    },
    [logout, navigate],
  );

  const loadMenu = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await productsService.getAdminProducts();
      setMenu(data);
    } catch (err) {
      if (handleAuthError(err)) return;
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [handleAuthError]);

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const hasProducts = useMemo(() => flattenMenu(menu).length > 0, [menu]);

  function toggleVisibility(category: ProductCategory, productId: number) {
    setSuccess('');
    setMenu((prev) => ({
      ...prev,
      [category]: prev[category].map((item) =>
        item.id === productId ? { ...item, isVisible: !item.isVisible } : item,
      ),
    }));
  }

  async function handleSave() {
    setError('');
    setSuccess('');
    setSaving(true);

    const products: ProductVisibilityUpdate[] = flattenMenu(menu).map((item) => ({
      id: item.id,
      isVisible: item.isVisible,
    }));

    try {
      const updated = await productsService.updateVisibility(products);
      setMenu(updated);
      setSuccess('Visibilidade do cardápio salva.');
    } catch (err) {
      if (handleAuthError(err)) return;
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <Header />
      <PageContainer>
        <Panel>
          <Title>Gerenciar cardápio</Title>
          <Subtitle>
            Marque os produtos que o cliente verá. As alterações só valem após Salvar.
          </Subtitle>

          {loading ? <EmptyCategory>Carregando produtos...</EmptyCategory> : null}

          {!loading && !hasProducts ? (
            <EmptyCategory>Nenhum produto cadastrado ainda.</EmptyCategory>
          ) : null}

          {!loading
            ? PRODUCT_CATEGORY_OPTIONS.map(({ value, label }) => (
                <AdminCategorySection
                  key={value}
                  label={label}
                  products={menu[value]}
                  onToggle={(productId) => toggleVisibility(value, productId)}
                />
              ))
            : null}

          {error ? <Message $variant="error">{error}</Message> : null}
          {success ? <Message $variant="success">{success}</Message> : null}

          <Actions>
            <SaveButton
              type="button"
              onClick={() => void handleSave()}
              disabled={loading || saving || !hasProducts}
            >
              {saving ? 'Salvando...' : 'Salvar'}
            </SaveButton>
            <SecondaryButton type="button" onClick={handleLogout}>
              Sair
            </SecondaryButton>
          </Actions>

          <NavLinks>
            <TextLink as={Link} to="/admin/cadastro">
              Cadastrar produto
            </TextLink>
            <TextLink as={Link} to="/">
              Ver cardápio do cliente
            </TextLink>
          </NavLinks>
        </Panel>
      </PageContainer>
    </>
  );
}
