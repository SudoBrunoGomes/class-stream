import React, { useState } from 'react';
import { Play, Search, X, Clock, BookOpen, Youtube, Plus, Trash2, Edit, Settings } from 'lucide-react';

const App = () => {
  const [videos, setVideos] = useState([
    {
      id: 1,
      title: "Node.js e Express - API RESTful",
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=450&fit=crop",
      instructor: "Roberto Martins",
      duration: "4:30:25",
      category: "Programação",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 2,
      title: "Figma Avançado para Designers",
      thumbnail: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&h=450&fit=crop",
      instructor: "Marina Souza",
      duration: "3:15:40",
      category: "Design",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 3,
      title: "Estratégias de Vendas Online",
      thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=450&fit=crop",
      instructor: "Lucas Fernandes",
      duration: "2:45:15",
      category: "Marketing",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 4,
      title: "Edição de Vídeo com DaVinci Resolve",
      thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=450&fit=crop",
      instructor: "Camila Pereira",
      duration: "5:20:30",
      category: "Design",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 5,
      title: "Técnicas de Iluminação Fotográfica",
      thumbnail: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=450&fit=crop",
      instructor: "André Oliveira",
      duration: "3:50:20",
      category: "Fotografia",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 6,
      title: "Gestão de Tempo e Produtividade",
      thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&h=450&fit=crop",
      instructor: "Beatriz Costa",
      duration: "2:10:45",
      category: "Produtividade",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 7,
      title: "Espanhol para Negócios",
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=450&fit=crop",
      instructor: "Marcelo Santos",
      duration: "4:05:15",
      category: "Idiomas",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 8,
      title: "TypeScript do Básico ao Avançado",
      thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=450&fit=crop",
      instructor: "Patrícia Lima",
      duration: "5:45:50",
      category: "Programação",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 9,
      title: "Instagram Marketing Completo",
      thumbnail: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&h=450&fit=crop",
      instructor: "Thiago Almeida",
      duration: "3:25:30",
      category: "Marketing",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: 10,
      title: "Mindfulness e Meditação Diária",
      thumbnail: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=450&fit=crop",
      instructor: "Juliana Rocha",
      duration: "1:55:20",
      category: "Produtividade",
      youtubeId: "dQw4w9WgXcQ"
    }
  ]);

  const [selectedVideo, setSelectedVideo] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('classstream_admin') === 'true';
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [view, setView] = useState('home'); // 'home', 'library', 'dashboard'
  const [activeCategory, setActiveCategory] = useState('Todos');

  const [formData, setFormData] = useState({
    title: '',
    thumbnail: '',
    instructor: '',
    duration: '',
    category: '',
    youtubeId: ''
  });

  const categories = ['Programação', 'Design', 'Marketing', 'Fotografia', 'Produtividade', 'Idiomas'];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Todos' || video.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getTotalDuration = () => {
    let totalSeconds = 0;
    videos.forEach(v => {
      const parts = v.duration.split(':').map(Number);
      if (parts.length === 2) { // mm:ss
        totalSeconds += parts[0] * 60 + parts[1];
      } else if (parts.length === 3) { // hh:mm:ss
        totalSeconds += parts[0] * 3600 + parts[1] * 60 + parts[2];
      }
    });
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const displayedVideos = showAll ? filteredVideos : filteredVideos.slice(0, 6);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginForm.email === 'admin@admin' && loginForm.password === 'admin') {
      setIsAdmin(true);
      localStorage.setItem('classstream_admin', 'true');
      setShowLoginModal(false);
      setLoginForm({ email: '', password: '' });
    } else {
      alert('Credenciais inválidas. Use admin@admin / admin');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setView('gallery');
    localStorage.removeItem('classstream_admin');
  };

  const handleAddVideo = (e) => {
    e.preventDefault();

    if (editingVideo) {
      // Editar vídeo existente
      setVideos(videos.map(v => v.id === editingVideo.id ? { ...formData, id: v.id } : v));
      setEditingVideo(null);
    } else {
      // Adicionar novo vídeo
      const newVideo = {
        ...formData,
        id: Date.now()
      };
      setVideos([...videos, newVideo]);
    }

    // Resetar formulário
    setFormData({
      title: '',
      thumbnail: '',
      instructor: '',
      duration: '',
      category: '',
      youtubeId: ''
    });
    setShowAddModal(false);
  };

  const handleEditVideo = (video) => {
    setEditingVideo(video);
    setFormData(video);
    setShowAddModal(true);
  };

  const handleDeleteVideo = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este vídeo?')) {
      setVideos(videos.filter(v => v.id !== id));
    }
  };

  const openAddModal = () => {
    setEditingVideo(null);
    setFormData({
      title: '',
      thumbnail: '',
      instructor: '',
      duration: '',
      category: '',
      youtubeId: ''
    });
    setShowAddModal(true);
  };

  const VideoCard = ({ video, index, isAdmin, onEdit, onDelete, onSelect }) => (
    <div
      className="group bg-[#1C1C24] rounded-xl overflow-hidden border border-[#1C1C24] hover:border-[#245CFF] transition-all hover:shadow-2xl hover:shadow-[#245CFF]/20 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div
        className="relative overflow-hidden aspect-video cursor-pointer"
        onClick={() => onSelect(video)}
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-transparent opacity-60"></div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 bg-[#245CFF] rounded-full flex items-center justify-center shadow-lg shadow-[#245CFF]/50 group-hover:scale-110 transition-transform">
            <Play size={24} fill="white" className="text-white ml-1" />
          </div>
        </div>

        <div className="absolute top-3 left-3 px-3 py-1 bg-[#245CFF]/90 backdrop-blur-sm rounded-full text-xs font-medium">
          {video.category}
        </div>

        <div className="absolute bottom-3 right-3 px-2 py-1 bg-[#0D0D10]/80 backdrop-blur-sm rounded text-xs font-medium flex items-center gap-1">
          <Clock size={12} />
          {video.duration}
        </div>

        {isAdmin && (
          <div className="absolute top-3 right-3 flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(video);
              }}
              className="p-2 bg-[#245CFF] hover:bg-[#446DFF] rounded-full transition-all"
            >
              <Edit size={16} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(video.id);
              }}
              className="p-2 bg-red-500 hover:bg-red-600 rounded-full transition-all"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="p-5">
        <h4 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-[#245CFF] transition-colors">
          {video.title}
        </h4>
        <div className="flex items-center gap-2 text-sm text-[#D9D9E0]/70">
          <BookOpen size={16} />
          <span>{video.instructor}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#0D0D10] text-[#D9D9E0] m-0 p-0">
      {/* Header */}
      <header className="bg-[#0D0D10] border-b border-[#1C1C24] sticky top-0 z-40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#245CFF] to-[#446DFF] rounded-lg flex items-center justify-center">
                <Play size={20} fill="white" className="text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#245CFF] to-[#446DFF] bg-clip-text text-transparent">
                ClassStream
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => setView('home')}
                className={`transition-colors font-medium ${view === 'home' ? 'text-[#245CFF]' : 'text-[#D9D9E0] hover:text-[#245CFF]'
                  }`}
              >
                Início
              </button>
              <button
                onClick={() => setView('library')}
                className={`transition-colors font-medium ${view === 'library' ? 'text-[#245CFF]' : 'text-[#D9D9E0] hover:text-[#245CFF]'
                  }`}
              >
                Cursos
              </button>
              <button
                onClick={() => setView('about')}
                className={`transition-colors font-medium ${view === 'about' ? 'text-[#245CFF]' : 'text-[#D9D9E0] hover:text-[#245CFF]'
                  }`}
              >
                Sobre
              </button>
            </nav>

            <div className="flex items-center gap-4">
              {isAdmin ? (
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setView(view === 'dashboard' ? 'gallery' : 'dashboard')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${view === 'dashboard'
                      ? 'bg-[#245CFF] text-white'
                      : 'bg-[#1C1C24] text-[#D9D9E0] hover:bg-[#245CFF]/20'
                      }`}
                  >
                    <Settings size={18} />
                    <span className="hidden sm:inline">
                      {view === 'dashboard' ? 'Ver Galeria' : 'Dashboard'}
                    </span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-[#D9D9E0]/60 hover:text-white transition-colors"
                  >
                    Sair
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-6 py-2 bg-[#245CFF] hover:bg-[#446DFF] text-white rounded-lg font-medium transition-all"
                >
                  Entrar
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {view === 'home' && (
        <>
          {/* Hero Section */}
          <section className="relative overflow-hidden py-16 px-6">
            <div className="absolute inset-0 bg-gradient-to-br from-[#245CFF]/10 to-transparent"></div>
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center mb-12 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#245CFF] to-[#446DFF] bg-clip-text text-transparent">
                  Aprenda com os melhores
                </h2>
                <p className="text-lg text-[#D9D9E0]/80 max-w-2xl mx-auto">
                  Cursos em vídeo de alta qualidade para turbinar sua carreira
                </p>
              </div>

              {/* Barra de Pesquisa */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#446DFF] transition-all group-focus-within:text-[#245CFF]" size={20} />
                  <input
                    type="text"
                    placeholder="Buscar por cursos, instrutores ou categorias..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-[#1C1C24] border border-[#1C1C24] rounded-xl text-[#D9D9E0] placeholder-[#D9D9E0]/50 focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20 transition-all"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Galeria de Vídeos (Destaques) */}
          <section className="max-w-7xl mx-auto px-6 pb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold">Cursos em Destaque</h3>
              <button
                onClick={() => setView('library')}
                className="text-[#245CFF] hover:underline font-medium"
              >
                Ver tudo
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredVideos.slice(0, 3).map((video, index) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  index={index}
                  isAdmin={isAdmin}
                  onEdit={handleEditVideo}
                  onDelete={handleDeleteVideo}
                  onSelect={setSelectedVideo}
                />
              ))}
            </div>
          </section>
        </>
      )}

      {view === 'library' && (
        <section className="max-w-7xl mx-auto px-6 py-12 animate-fade-in">
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-4">Biblioteca de Conteúdo</h2>

            {/* Filtros por Categoria */}
            <div className="flex flex-wrap gap-3 mb-8">
              {['Todos', ...categories].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                    ? 'bg-[#245CFF] text-white shadow-lg shadow-[#245CFF]/30'
                    : 'bg-[#1C1C24] text-[#D9D9E0]/60 hover:bg-[#1C1C24]/80'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Barra de Pesquisa Biblioteca */}
            <div className="relative group max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#446DFF]" size={18} />
              <input
                type="text"
                placeholder="Pesquisar na biblioteca..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#1C1C24] border border-[#1C1C24] rounded-xl text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold">
              {activeCategory === 'Todos' ? 'Todos os Vídeos' : `Vídeos de ${activeCategory}`}
            </h3>
            <span className="text-[#D9D9E0]/60">{filteredVideos.length} resultados</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredVideos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                index={index}
                isAdmin={isAdmin}
                onEdit={handleEditVideo}
                onDelete={handleDeleteVideo}
                onSelect={setSelectedVideo}
              />
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-20 bg-[#1C1C24]/30 rounded-3xl border border-dashed border-[#1C1C24]">
              <div className="w-16 h-16 bg-[#1C1C24] rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-[#446DFF]" />
              </div>
              <p className="text-lg text-[#D9D9E0]/60">Nenhum vídeo encontrado nesta categoria</p>
            </div>
          )}
        </section>
      )}

      {view === 'about' && (
        <section className="max-w-5xl mx-auto px-6 py-16 animate-fade-in">
          <div className="bg-[#1C1C24] rounded-3xl p-8 md:p-12 border border-[#245CFF]/20">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#245CFF] to-[#446DFF] bg-clip-text text-transparent">
                ClassStream 📚
              </h1>
              <p className="text-lg text-[#D9D9E0]/80 max-w-3xl mx-auto">
                Uma plataforma web para gerenciar e visualizar aulas em vídeo. A aplicação permite que instrutores e administradores adicionem, editem e organizem conteúdo educacional de forma simples e intuitiva.
              </p>
            </div>

            <div className="space-y-10">
              {/* Funcionalidades */}
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-3xl">🎯</span>
                  Funcionalidades
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { icon: '📹', title: 'Catálogo de Vídeos', desc: 'Visualize uma coleção de aulas com miniaturas, título, instrutor e duração' },
                    { icon: '🔍', title: 'Busca Avançada', desc: 'Procure vídeos por título, instrutor ou categoria' },
                    { icon: '📂', title: 'Categorização', desc: 'Organize vídeos por categorias diversas' },
                    { icon: '➕', title: 'Adicionar Vídeos', desc: 'Insira novos vídeos com informações completas' },
                    { icon: '✏️', title: 'Editar Vídeos', desc: 'Modifique informações de vídeos existentes' },
                    { icon: '🗑️', title: 'Deletar Vídeos', desc: 'Remova vídeos do catálogo' },
                    { icon: '▶️', title: 'Reprodutor de Vídeos', desc: 'Assista aos vídeos diretamente na plataforma' },
                    { icon: '🎨', title: 'Interface Responsiva', desc: 'Design moderno e adaptável' },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-[#0D0D10]/50 p-4 rounded-xl border border-[#1C1C24] hover:border-[#245CFF]/30 transition-all">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <h3 className="font-semibold mb-1">{item.title}</h3>
                          <p className="text-sm text-[#D9D9E0]/60">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tecnologias */}
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-3xl">🛠️</span>
                  Tecnologias Utilizadas
                </h2>
                <div className="flex flex-wrap gap-3">
                  {[
                    'React 19',
                    'Vite 7',
                    'Tailwind CSS 3',
                    'Lucide React',
                    'ESLint'
                  ].map((tech, idx) => (
                    <span key={idx} className="px-4 py-2 bg-[#245CFF]/10 text-[#245CFF] rounded-full text-sm font-medium border border-[#245CFF]/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Como Usar */}
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-3xl">🎬</span>
                  Como Usar a Aplicação
                </h2>
                <div className="space-y-3">
                  {[
                    'Navegue entre Início e Biblioteca usando o menu superior',
                    'Use a barra de busca para encontrar vídeos específicos',
                    'Filtre por categorias na página da Biblioteca',
                    'Clique em "Entrar" para acessar o modo administrador (admin@admin / admin)',
                    'No Dashboard, gerencie todo o conteúdo da plataforma',
                    'Clique em qualquer vídeo para reproduzi-lo'
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-[#0D0D10]/30 p-4 rounded-lg">
                      <span className="flex-shrink-0 w-6 h-6 bg-[#245CFF] rounded-full flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </span>
                      <p className="text-[#D9D9E0]/80">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="text-center pt-8 border-t border-[#1C1C24]">

                <p className="text-sm text-[#D9D9E0]/40">ClassStream © 2026</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {view === 'dashboard' && isAdmin && (
        /* Dashboard Administrativo */
        <section className="max-w-7xl mx-auto px-6 pb-16 animate-fade-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Painel de Controle</h2>
              <p className="text-[#D9D9E0]/60">Gerencie seu catálogo de vídeos</p>
            </div>
            <button
              onClick={openAddModal}
              className="flex items-center gap-2 px-6 py-3 bg-[#245CFF] hover:bg-[#446DFF] text-white rounded-xl font-medium transition-all shadow-lg shadow-[#245CFF]/20"
            >
              <Plus size={20} />
              Novo Vídeo
            </button>
          </div>

          {/* Cards de Estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#1C1C24] p-6 rounded-2xl border border-[#1C1C24]">
              <p className="text-sm text-[#D9D9E0]/60 mb-1">Total de Vídeos</p>
              <h4 className="text-3xl font-bold">{videos.length}</h4>
            </div>
            <div className="bg-[#1C1C24] p-6 rounded-2xl border border-[#1C1C24]">
              <p className="text-sm text-[#D9D9E0]/60 mb-1">Categorias Ativas</p>
              <h4 className="text-3xl font-bold">
                {new Set(videos.map(v => v.category)).size}
              </h4>
            </div>
            <div className="bg-[#1C1C24] p-6 rounded-2xl border border-[#1C1C24]">
              <p className="text-sm text-[#D9D9E0]/60 mb-1">Tempo Total</p>
              <h4 className="text-3xl font-bold">
                {getTotalDuration()}
              </h4>
            </div>
          </div>

          {/* Tabela de Gerenciamento */}
          <div className="bg-[#1C1C24] rounded-2xl border border-[#1C1C24] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#0D0D10]">
                    <th className="px-6 py-4 text-sm font-semibold">Vídeo</th>
                    <th className="px-6 py-4 text-sm font-semibold">Instrutor</th>
                    <th className="px-6 py-4 text-sm font-semibold">Categoria</th>
                    <th className="px-6 py-4 text-sm font-semibold">Duração</th>
                    <th className="px-6 py-4 text-sm font-semibold text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0D0D10]">
                  {videos.map((video) => (
                    <tr key={video.id} className="hover:bg-[#0D0D10]/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={video.thumbnail}
                            className="w-12 h-8 rounded object-cover"
                            alt=""
                          />
                          <span className="font-medium line-clamp-1">{video.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#D9D9E0]/70">{video.instructor}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-[#245CFF]/10 text-[#245CFF] rounded text-xs font-medium">
                          {video.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#D9D9E0]/70">{video.duration}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditVideo(video)}
                            className="p-2 hover:bg-[#245CFF]/20 text-[#245CFF] rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteVideo(video.id)}
                            className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                            title="Excluir"
                          >
                            <Trash2 size={18} />
                          </button>
                          <button
                            onClick={() => setSelectedVideo(video)}
                            className="p-2 hover:bg-[#D9D9E0]/10 text-[#D9D9E0] rounded-lg transition-colors"
                            title="Visualizar"
                          >
                            <Play size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Modal de Login */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D10]/95 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#1C1C24] rounded-2xl overflow-hidden border border-[#245CFF]/30 shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between p-6 border-b border-[#1C1C24]">
              <h3 className="text-2xl font-bold">Acesso Admin</h3>
              <button
                onClick={() => setShowLoginModal(false)}
                className="w-10 h-10 bg-[#0D0D10]/80 hover:bg-[#245CFF] rounded-full flex items-center justify-center transition-all"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF]"
                  placeholder="admin@admin"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Senha</label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF]"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#245CFF] hover:bg-[#446DFF] text-white rounded-lg font-medium transition-all"
              >
                Entrar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Adicionar/Editar Vídeo */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D10]/95 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#1C1C24] rounded-2xl overflow-hidden border border-[#245CFF]/30 shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#1C1C24]">
              <h3 className="text-2xl font-bold">
                {editingVideo ? 'Editar Vídeo' : 'Adicionar Novo Vídeo'}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingVideo(null);
                }}
                className="w-10 h-10 bg-[#0D0D10]/80 hover:bg-[#245CFF] rounded-full flex items-center justify-center transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Formulário */}
            <form onSubmit={handleAddVideo} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium mb-2">Título do Vídeo *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20"
                  placeholder="Ex: Introdução ao JavaScript"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ID do Vídeo do YouTube *</label>
                <input
                  type="text"
                  name="youtubeId"
                  value={formData.youtubeId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20"
                  placeholder="Ex: dQw4w9WgXcQ"
                />
                <p className="text-xs text-[#D9D9E0]/50 mt-1">
                  O ID está na URL: youtube.com/watch?v=<strong>dQw4w9WgXcQ</strong>
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Instrutor *</label>
                <input
                  type="text"
                  name="instructor"
                  value={formData.instructor}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20"
                  placeholder="Ex: João Silva"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Duração *</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20"
                    placeholder="Ex: 15:30"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Categoria *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20"
                  >
                    <option value="">Selecione...</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">URL da Thumbnail *</label>
                <input
                  type="url"
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#0D0D10] border border-[#1C1C24] rounded-lg text-[#D9D9E0] focus:outline-none focus:border-[#245CFF] focus:ring-2 focus:ring-[#245CFF]/20"
                  placeholder="https://exemplo.com/imagem.jpg"
                />
                <p className="text-xs text-[#D9D9E0]/50 mt-1">
                  Use imagens do Unsplash ou outra fonte
                </p>
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingVideo(null);
                  }}
                  className="flex-1 px-6 py-3 bg-[#0D0D10] hover:bg-[#1C1C24] rounded-lg font-medium transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#245CFF] hover:bg-[#446DFF] text-white rounded-lg font-medium transition-all"
                >
                  {editingVideo ? 'Salvar Alterações' : 'Adicionar Vídeo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Vídeo (Pop-up) */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D10]/95 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-5xl bg-[#1C1C24] rounded-2xl overflow-hidden border border-[#245CFF]/30 shadow-2xl shadow-[#245CFF]/20 animate-scale-in">
            {/* Botão Fechar */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 z-50 w-10 h-10 bg-[#0D0D10]/80 hover:bg-[#245CFF] rounded-full flex items-center justify-center transition-all backdrop-blur-sm"
            >
              <X size={20} />
            </button>

            {/* Player do YouTube */}
            <div className="relative aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>

            {/* Informações do Vídeo */}
            <div className="p-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="px-3 py-1 bg-[#245CFF]/20 text-[#245CFF] rounded-full text-sm font-medium">
                  {selectedVideo.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{selectedVideo.title}</h3>
              <div className="flex items-center gap-4 text-[#D9D9E0]/70">
                <span className="flex items-center gap-2">
                  <BookOpen size={18} />
                  {selectedVideo.instructor}
                </span>
                <span>•</span>
                <span className="flex items-center gap-2">
                  <Clock size={18} />
                  {selectedVideo.duration}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out backwards;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;
