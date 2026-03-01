import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Header from '@/components/Header';
import CategoryBar from '@/components/CategoryBar';
import StoreCard from '@/components/StoreCard';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import heroBanner from '@/assets/hero-banner.png';

type StoreRow = Tables<'stores'>;

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [stores, setStores] = useState<StoreRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStores = async () => {
      const { data } = await supabase.from('stores').select('*');
      if (data) setStores(data);
      setLoading(false);
    };
    fetchStores();
  }, []);

  const filtered = stores.filter(s => {
    const matchCat = !selectedCategory || s.categories.includes(selectedCategory);
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative h-48 sm:h-64 overflow-hidden">
        <img src={heroBanner} alt="Vai Food - Peça sua comida favorita" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 px-4">
          <div className="container mx-auto">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3">O que você quer comer?</h1>
            <div className="relative max-w-md">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar lojas..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card shadow-card text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 pb-8">
        <CategoryBar selected={selectedCategory} onSelect={setSelectedCategory} />

        <h2 className="text-lg font-bold text-foreground mt-4 mb-4">
          {selectedCategory ? `Lojas de ${selectedCategory}` : 'Todas as lojas'}
          <span className="text-muted-foreground font-normal text-sm ml-2">({filtered.length})</span>
        </h2>

        {loading ? (
          <div className="text-center py-16 text-muted-foreground">Carregando...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-2">😕</p>
            <p>Nenhuma loja encontrada</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(store => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
