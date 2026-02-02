import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../store/slices/cartSlice";
import ProductCard from "./ProductCard";

const mockProduct = {
  id: 1,
  title: "Test Product",
  price: 10.99,
  description: "This is a test product description.",
  image: "test-image.jpg",
};

const renderWithProviders = (component) => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
  });

  return render(
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>,
  );
};

test("renders product card correctly", () => {
  renderWithProviders(<ProductCard product={mockProduct} />);

  expect(screen.getByText("Test Product")).toBeInTheDocument();
  expect(screen.getByText("$10.99")).toBeInTheDocument();
  expect(
    screen.getByText("This is a test product description...."),
  ).toBeInTheDocument();
  expect(screen.getByRole("img")).toHaveAttribute("src", "test-image.jpg");
});

test("adds product to cart when button is clicked", () => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
  });

  render(
    <Provider store={store}>
      <BrowserRouter>
        <ProductCard product={mockProduct} />
      </BrowserRouter>
    </Provider>,
  );

  const addButton = screen.getByText("Add to Cart");
  fireEvent.click(addButton);

  expect(store.getState().cart.items).toHaveLength(1);
  expect(store.getState().cart.items[0]).toEqual({
    ...mockProduct,
    quantity: 1,
  });
});
