import Products from "./Products";

function Home() {
  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h1>Welcome to MyShop 🛒</h1>
      <p>Best products at best prices</p>
      <Products/> 
    </div>
  );
}

export default Home;