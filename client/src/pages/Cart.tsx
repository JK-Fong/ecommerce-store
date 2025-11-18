import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Trash2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const { data: cartItems, isLoading } = trpc.cart.getCart.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-4">请先登录</p>
          <Link href="/">
            <a>
              <Button>返回首页</Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const isEmpty = !cartItems || cartItems.length === 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/">
            <a className="hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-6 h-6" />
            </a>
          </Link>
          <h1 className="text-xl font-bold">购物车</h1>
        </div>
      </header>

      {/* Cart Content */}
      <main className="container mx-auto px-4 py-8">
        {isEmpty ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">购物车为空</p>
            <Link href="/">
              <a>
                <Button>继续购物</Button>
              </a>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems?.map((item) => (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">商品 ID: {item.productId}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          数量: {item.quantity}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          添加时间: {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Cart Summary */}
            <div>
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>订单汇总</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">商品数量</span>
                    <span>{cartItems?.length || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">小计</span>
                    <span>¥0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">运费</span>
                    <span>¥0.00</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between font-bold">
                    <span>总计</span>
                    <span className="text-primary">¥0.00</span>
                  </div>
                  <Button className="w-full">结算</Button>
                  <Link href="/">
                    <a>
                      <Button variant="outline" className="w-full">
                        继续购物
                      </Button>
                    </a>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
