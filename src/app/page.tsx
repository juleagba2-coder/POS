"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Search,
  Star,
  User,
  Settings,
  Bell,
  ChevronDown,
  Minus,
  Plus,
  Trash2,
  Grid3X3,
  Maximize,
  Monitor,
  BarChart3,
  Home
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const categories = ["All", "Headset", "Shoes", "Mobiles", "Watches", "Laptops", "Appliance"];

const products: Product[] = [
  {
    id: "1",
    name: "iPhone 14 64GB",
    price: 15800,
    category: "Mobiles",
    image: "https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?w=400&h=400&fit=crop&crop=center",
    inStock: true
  },
  {
    id: "2",
    name: "MacBook Pro",
    price: 1000,
    category: "Laptops",
    image: "https://cdn.prod.website-files.com/64fece60033643f046fc5137/6839bb0e8dd86ec2f9830a78_malte-helmhold-0fy6aJoPRhc-unsplash%20(1).jpg",
    inStock: true
  },
  {
    id: "3",
    name: "Rolex Tribute V3",
    price: 6800,
    category: "Watches",
    image: "https://www.lifewire.com/thmb/2ogc_W2QDfRd1XmETaxv12J6xRQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/daniel-romero-FVnt2Djs8_E-unsplash-4d76b47ed2964067b4ba0e9aa08ecb36.jpg",
    inStock: true
  },
  {
    id: "4",
    name: "Red Nike Angelo",
    price: 7800,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&crop=center",
    inStock: true
  },
  {
    id: "5",
    name: "Airpod 2",
    price: 5478,
    category: "Headset",
    image: "https://plus.unsplash.com/premium_photo-1668418188837-d40b734ed6d2?w=400&h=400&fit=crop&crop=center",
    inStock: true
  },
  {
    id: "6",
    name: "Blue White OGR",
    price: 987,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center",
    inStock: true
  },
  {
    id: "7",
    name: "IdeaPad Slim 5 Gen 7",
    price: 1454,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&crop=center",
    inStock: true
  },
  {
    id: "8",
    name: "SWAGME",
    price: 6587,
    category: "Headset",
    image: "https://www.thebridgecorp.com/wp-content/uploads/elementor/thumbs/dan-farrell-FnR2U1lXsBQ-unsplash-scaled-q9zmad61uoyo83orh4z9q6rsiqdhwg9whz6at5f50w.jpg",
    inStock: true
  }
];

export default function POSDashboard() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderItems, setOrderItems] = useState<OrderItem[]>([
    { id: "1", name: "iPhone 14 64GB", price: 15800, quantity: 1 },
    { id: "4", name: "Red Nike Angelo", price: 398, quantity: 4 },
    { id: "tablet", name: "Tablet 1.02 inch", price: 3000, quantity: 4 },
    { id: "ideapad", name: "IdeaPad Slim 3i", price: 3000, quantity: 4 }
  ]);
  const [selectedProductIds, setSelectedProductIds] = useState<Set<string>>(new Set(["5"]));

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToOrder = (product: Product) => {
    const existingItem = orderItems.find(item => item.id === product.id);
    if (existingItem) {
      setOrderItems(orderItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setOrderItems([...orderItems, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      }]);
    }
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setOrderItems(orderItems.filter(item => item.id !== id));
    } else {
      setOrderItems(orderItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const toggleSelectProduct = (id: string) => {
    setSelectedProductIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 40.21;
  const tax = 25;
  const coupon = 25;
  const total = subtotal + shipping + tax - coupon;

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">D</span>
            </div>
            <span className="font-semibold text-lg">dreamr</span>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            POS 09:26:32
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Home className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
          <Select defaultValue="freshmart">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="freshmart">Freshmart</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Maximize className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Monitor className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <BarChart3 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="w-4 h-4" />
            </Button>
            <Avatar className="w-8 h-8">
              <AvatarFallback>WA</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Left Sidebar */}
        <div className="w-20 bg-white border-r p-3 flex flex-col gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "ghost"}
              className="h-16 flex flex-col gap-1 text-xs p-2"
              onClick={() => setSelectedCategory(category)}
            >
              {category === "All" && "📋"}
              {category === "Headset" && "🎧"}
              {category === "Shoes" && "👟"}
              {category === "Mobiles" && "📱"}
              {category === "Watches" && "⌚"}
              {category === "Laptops" && "💻"}
              {category === "Appliance" && "📺"}
              <span className="leading-tight">{category}</span>
            </Button>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">
              Welcome, Wesley Adrian
            </h1>
            <p className="text-gray-500">December 24, 2024</p>
          </div>

          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search Product"
                className="pl-10"
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="bg-slate-700 hover:bg-slate-800">
              👁️ View All Brands
            </Button>
            <Button className="bg-orange-100 text-orange-700 hover:bg-orange-200">
              ⭐ Featured
            </Button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-4 gap-4">
            {filteredProducts.map((product) => {
              const isSelected = selectedProductIds.has(product.id);
              return (
                <Card
                  key={product.id}
                  className={`p-4 hover:shadow-md transition-shadow cursor-pointer ${isSelected ? "border-4 border-green-500" : ""}`}
                  onClick={() => toggleSelectProduct(product.id)}
                >
                  <div className="text-center mb-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="mx-auto h-24 w-auto object-contain mb-2"
                    />
                    <h3 className="font-medium text-sm mb-1">{product.name}</h3>
                    <p className="text-xs text-gray-500">{product.category}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">${product.price}</span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToOrder(product);
                        }}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">4</span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToOrder(product);
                        }}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar - Order Panel */}
        <div className="w-80 bg-white border-l p-4 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Order List</h2>
            <Badge className="bg-gray-100 text-gray-700">$ORDL23</Badge>
          </div>

          {/* Customer Information */}
          <Card className="p-3 mb-4">
            <h3 className="font-medium mb-2">Customer Information</h3>
            <Select defaultValue="walk-in">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="walk-in">Walk in Customer</SelectItem>
              </SelectContent>
            </Select>
            <div className="mt-3 p-3 bg-orange-50 rounded border-l-4 border-orange-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">James Anderson</p>
                  <div className="flex gap-2 mt-1">
                    <Badge className="bg-blue-100 text-blue-700">Bonus 148</Badge>
                    <Badge className="bg-green-100 text-green-700">Loyalty $20</Badge>
                  </div>
                </div>
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                  Apply
                </Button>
              </div>
            </div>
          </Card>

          {/* Order Items */}
          <div className="flex-1 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">Order Details</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Items: {orderItems.length}</span>
                <Button variant="ghost" size="sm" className="text-red-500">
                  Clear all
                </Button>
              </div>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {orderItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-2 border rounded">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-6 w-6"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-6 w-6"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                    <span className="w-16 text-right text-sm font-medium">
                      ${item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discount */}
          <Card className="p-3 mb-4 bg-indigo-50 border-indigo-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-indigo-700">Discount 5%</p>
                <p className="text-sm text-indigo-600">For $20 Minimum Purchase, all Items</p>
              </div>
              <Button variant="ghost" size="icon" className="text-red-500">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* Payment Summary */}
          <div className="space-y-2 mb-4">
            <h3 className="font-medium">Payment Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shipping}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax}</span>
              </div>
              <div className="flex justify-between">
                <span>Coupon</span>
                <span>-${coupon}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Discount</span>
                <span className="text-red-500">-$15.21</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="bg-white border-t p-4">
        <div className="flex gap-3 justify-center">
          <Button className="bg-orange-500 hover:bg-orange-600">Hold</Button>
          <Button className="bg-blue-500 hover:bg-blue-600">Void</Button>
          <Button className="bg-cyan-500 hover:bg-cyan-600">Payment</Button>
          <Button className="bg-gray-700 hover:bg-gray-800">View Orders</Button>
          <Button className="bg-indigo-500 hover:bg-indigo-600">Reset</Button>
          <Button className="bg-red-500 hover:bg-red-600">Transaction</Button>
        </div>
      </div>
    </div>
  );
}
