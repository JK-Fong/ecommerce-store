import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Search, Menu, X, LogOut, LogIn } from "lucide-react";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch products
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery({});

  // Fetch user's cart
  const { data: cartItems } = trpc.cart.getCart.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const cartCount = cartItems?.length || 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity">
              <ShoppingCart className="w-6 h-6" />
              {APP_TITLE}
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索商品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link href="/cart">
                  <a className="relative hover:opacity-80 transition-opacity">
                    <ShoppingCart className="w-6 h-6" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </a>
                </Link>
                <span className="text-sm text-muted-foreground">{user?.name || "用户"}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => logout()}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  退出
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => (window.location.href = getLoginUrl())}
                className="flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                登录
              </Button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border p-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索商品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">{user?.name || "用户"}</div>
                <Link href="/cart">
                  <a className="block py-2 hover:opacity-80 transition-opacity">
                    购物车 ({cartCount})
                  </a>
                </Link>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2"
                  onClick={() => logout()}
                >
                  <LogOut className="w-4 h-4" />
                  退出
                </Button>
              </div>
            ) : (
              <Button
                className="w-full flex items-center justify-center gap-2"
                onClick={() => (window.location.href = getLoginUrl())}
              >
                <LogIn className="w-4 h-4" />
                登录
              </Button>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">欢迎来到 {APP_TITLE}</h1>
          <p className="text-lg text-muted-foreground mb-8">发现最优质的商品，享受最佳购物体验</p>
          <Button size="lg">开始购物</Button>
        </div>
      </section>

      {/* Products Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">热门商品</h2>
          <p className="text-muted-foreground">精选优质商品，为您提供最佳选择</p>
        </div>

        {productsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-48 bg-muted rounded-t-lg"></div>
                <CardContent className="pt-4">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <a className="group">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
                    {product.imageUrl ? (
                      <div className="h-48 bg-muted overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-muted flex items-center justify-center">
                        <ShoppingCart className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                    <CardContent className="pt-4">
                      <h3 className="font-semibold line-clamp-2 mb-2">{product.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">
                          ¥{(product.price / 100).toFixed(2)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          库存: {product.stock}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">暂无商品</p>
            <Button variant="outline">返回首页</Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">关于我们</h3>
              <p className="text-sm text-muted-foreground">
                提供优质商品和卓越的购物体验
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">快速链接</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">首页</a></li>
                <li><a href="#" className="hover:text-foreground">商品</a></li>
                <li><a href="#" className="hover:text-foreground">关于</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">客服</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">联系我们</a></li>
                <li><a href="#" className="hover:text-foreground">常见问题</a></li>
                <li><a href="#" className="hover:text-foreground">退货政策</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">关注我们</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">微博</a></li>
                <li><a href="#" className="hover:text-foreground">微信</a></li>
                <li><a href="#" className="hover:text-foreground">抖音</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 {APP_TITLE}. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
