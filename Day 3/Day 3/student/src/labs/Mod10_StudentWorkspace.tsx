
import React, { useState, useEffect } from 'react';

// ============================================
// 1. TYPES AND FOOD DATA
// ============================================

type Category = 'All' | 'Breakfast' | 'Lunch' | 'Dessert';

type Food = {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  emoji: string;
  description: string;
  status: 'Popular' | 'New' | 'Bestseller';
};

const foodData: Food[] = [
  {
    id: 1,
    name: 'Masala Dosa',
    category: 'Breakfast',
    price: 90,
    emoji: '🥘',
    description: 'Crispy dosa served with potato masala, chutney and sambar.',
    status: 'Bestseller'
  },
  {
    id: 2,
    name: 'Pancakes',
    category: 'Breakfast',
    price: 149,
    emoji: '🥞',
    description: 'Fluffy pancakes served with fresh fruits and syrup.',
    status: 'Popular'
  },
  {
    id: 3,
    name: 'Veg Burger',
    category: 'Lunch',
    price: 129,
    emoji: '🍔',
    description: 'Delicious vegetable burger with fresh lettuce and cheese.',
    status: 'Popular'
  },
  {
    id: 4,
    name: 'Paneer Biryani',
    category: 'Lunch',
    price: 189,
    emoji: '🍛',
    description: 'Aromatic basmati rice cooked with paneer and spices.',
    status: 'Bestseller'
  },
  {
    id: 5,
    name: 'Chocolate Cake',
    category: 'Dessert',
    price: 120,
    emoji: '🍰',
    description: 'Rich chocolate cake with creamy chocolate frosting.',
    status: 'New'
  },
  {
    id: 6,
    name: 'Ice Cream',
    category: 'Dessert',
    price: 80,
    emoji: '🍨',
    description: 'Creamy vanilla ice cream with chocolate toppings.',
    status: 'Popular'
  }
];

// ============================================
// 2. CUSTOM FETCH HOOK
// ============================================

type FetchStatus = 'loading' | 'error' | 'success';

function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    setStatus('loading');
    setError(null);

    const timer = setTimeout(() => {
      try {
        if (url !== '/api/foods') {
          throw new Error('Unable to fetch food data');
        }

        if (active) {
          setData(foodData as T);
          setStatus('success');
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : 'Unknown error'
          );
          setStatus('error');
        }
      }
    }, 600);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [url, retry]);

  const refetch = () => {
    setRetry(prev => prev + 1);
  };

  return { data, status, error, refetch };
}

// ============================================
// 3. REUSABLE BADGE COMPONENT
// ============================================

const Badge: React.FC<{ status: Food['status'] }> = ({ status }) => {
  const colors = {
    Popular: 'bg-blue-100 text-blue-700',
    New: 'bg-green-100 text-green-700',
    Bestseller: 'bg-orange-100 text-orange-700'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${colors[status]}`}>
      {status}
    </span>
  );
};

// ============================================
// 4. MAIN APPLICATION
// ============================================

export const Mod10_StudentWorkspace: React.FC = () => {

  const { data, status, error, refetch } =
    useFetch<Food[]>('/api/foods');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // ==========================================
  // 5. SIMULATED URL
  // ==========================================

  const params = new URLSearchParams();

  if (search.trim()) {
    params.set('search', search.trim());
  }

  if (category !== 'All') {
    params.set('category', category.toLowerCase());
  }

  const query = params.toString();

  const currentUrl =
    selectedId !== null
      ? `/items/${selectedId}`
      : query
        ? `/?${query}`
        : '/';

  // ==========================================
  // 6. FILTER FOOD
  // ==========================================

  const filteredFoods = (data ?? []).filter(food => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || food.category === category;

    return matchesSearch && matchesCategory;
  });

  // ==========================================
  // 7. FIND SELECTED FOOD
  // ==========================================

  const selectedFood = data?.find(
    food => food.id === selectedId
  );

  // ==========================================
  // 8. APPLICATION UI
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-8">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-7">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            🍽️ Food Explorer
          </h1>

          <p className="text-slate-500 mt-2">
            Discover delicious food for every mood!
          </p>
        </div>

        {/* URL BAR */}
        <div className="bg-slate-900 text-green-400 p-4 rounded-xl mb-6 flex gap-3 items-center">
          <span className="text-white font-bold">URL:</span>
          <code className="text-sm break-all">{currentUrl}</code>
        </div>

        {/* DETAIL PAGE */}
        {selectedId !== null ? (

          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-2xl mx-auto">

            <button
              onClick={() => setSelectedId(null)}
              className="text-blue-600 font-bold hover:text-blue-800 mb-6"
            >
              ← Back
            </button>

            {selectedFood ? (
              <>
                <div className="bg-orange-50 rounded-2xl p-10 text-center mb-6">
                  <span className="text-8xl">
                    {selectedFood.emoji}
                  </span>
                </div>

                <div className="flex justify-between items-center flex-wrap gap-3">
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {selectedFood.name}
                  </h2>

                  <Badge status={selectedFood.status} />
                </div>

                <p className="text-slate-500 mt-3">
                  Category: {selectedFood.category}
                </p>

                <p className="text-slate-600 mt-4 leading-relaxed">
                  {selectedFood.description}
                </p>

                <p className="text-3xl text-green-600 font-extrabold mt-6">
                  ₹{selectedFood.price}
                </p>
              </>
            ) : (
              <p className="text-red-500">Food item not found.</p>
            )}

          </div>

        ) : (

          <>
            {/* SEARCH BAR */}
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍 Search your favourite food..."
              className="w-full p-4 rounded-xl border border-slate-300 bg-white mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* CATEGORY BUTTONS */}
            <div className="flex flex-wrap gap-3 mb-6">

              {(['All', 'Breakfast', 'Lunch', 'Dessert'] as Category[]).map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2 rounded-full font-bold transition ${category === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-700 hover:bg-blue-100'
                    }`}
                >
                  {cat}
                </button>
              ))}

            </div>

            {/* TITLE AND REFRESH */}
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-extrabold text-slate-900">
                Explore Food
              </h2>

              <button
                onClick={refetch}
                className="text-blue-600 font-bold hover:text-blue-800"
              >
                🔄 Refresh
              </button>
            </div>

            {/* LOADING */}
            {status === 'loading' && (
              <div className="bg-white p-10 rounded-xl text-center">
                <p className="text-lg">⏳ Loading food items...</p>
              </div>
            )}

            {/* ERROR */}
            {status === 'error' && (
              <div className="bg-white p-10 rounded-xl text-center">
                <p className="text-red-600 font-bold">❌ {error}</p>

                <button
                  onClick={refetch}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-4"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* SUCCESS */}
            {status === 'success' && (

              filteredFoods.length === 0 ? (

                <div className="bg-white rounded-xl p-10 text-center">
                  <p className="text-slate-500">
                    😕 No food items found!
                  </p>
                </div>

              ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                  {filteredFoods.map(food => (

                    <div
                      key={food.id}
                      onClick={() => setSelectedId(food.id)}
                      className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition duration-200"
                    >

                      <div className="bg-orange-50 p-8 text-center">
                        <span className="text-6xl">
                          {food.emoji}
                        </span>
                      </div>

                      <div className="p-5">

                        <div className="flex justify-between items-center flex-wrap gap-2 mb-3">
                          <span className="text-xs font-bold text-slate-500 uppercase">
                            {food.category}
                          </span>

                          <Badge status={food.status} />
                        </div>

                        <h3 className="text-lg font-extrabold text-slate-900">
                          {food.name}
                        </h3>

                        <p className="text-sm text-slate-500 mt-2">
                          {food.description}
                        </p>

                        <div className="flex justify-between items-center mt-5">
                          <span className="text-xl font-extrabold text-green-600">
                            ₹{food.price}
                          </span>

                          <span className="text-blue-600 font-bold text-sm">
                            View Details →
                          </span>
                        </div>

                      </div>
                    </div>

                  ))}

                </div>

              )
            )}

          </>
        )}

      </div>
    </div>
  );
};
