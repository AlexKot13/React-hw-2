import Greeting from "./Greeting"
import ShoppingList from "./ShoppingList"
import OrderStatus from "./OrderStatus"

function App() {
  const products = ['fruits', 'eggs', 'fish', 'cheese', 'juice', 'vegetables']
  const ordersData = [
    {orderId: 123, status: 'processed'},
    {orderId: 124, status: 'on the way'},
    {orderId: 125, status: 'delivered'}
  ]
  return (
    <div className="App">
      <Greeting name="Alex" />
      <h2>Shopping List</h2>
      <ShoppingList items={products} />
      <h2>Order Statuses</h2>
      {ordersData.map((order) => (
      <OrderStatus orderId={order.orderId} status={order.status} />
      ))}
    </div>
  );
}

export default App;
