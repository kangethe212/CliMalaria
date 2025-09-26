import { render, screen } from "@testing-library/react";
import LandingPage from "../pages/LandingPage";
import { MemoryRouter } from "react-router-dom";

test("renders the Climalaria landing page hero text", () => {
  render(
    <MemoryRouter>
      <LandingPage />
    </MemoryRouter>
  );

  const heroText = screen.getByText(
    /predict malaria cases in various kenyan counties with climalaria/i
  );

  expect(heroText).toBeInTheDocument();
});
