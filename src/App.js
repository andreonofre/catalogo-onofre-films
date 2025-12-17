import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import GlobalStyle from "./styles/GlobalStyle";
import styled from "styled-components";
import { appRoutes } from "./routes/routes";

const AppWrapper = styled.div`
  min-height: 100vh;
  background: #0b0b0f;
`;

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 12px 32px;
  background: rgba(7, 7, 12, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #232334;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BrandBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

const Brand = styled.div`
  font-weight: 600;
  font-size: 22px;
  letter-spacing: 0.04em;
`;

const BrandAccent = styled.span`
  color: #7f5af0;
`;

const BrandTag = styled.span`
  font-size: 11px;
  color: #a1a1c7;
`;

const Nav = styled.nav`
  display: flex;
  gap: 14px;
  align-items: center;
`;

const NavLink = styled(Link)`
  font-size: 14px;
  padding: 6px 12px;
  border-radius: 999px;
  transition: background 0.2s ease, color 0.2s ease;
  color: #d7d7f8;

  &:hover {
    background: #222233;
    color: #ffffff;
  }
`;

const Main = styled.main`
  padding: 96px 16px 40px;
`;

const Footer = styled.footer`
  padding: 12px 16px;
  font-size: 12px;
  text-align: center;
  background: #111118;
  border-top: 1px solid #232334;
`;

function App() {
  return (
    <BrowserRouter>
      <AppWrapper>
        <GlobalStyle />

        <Header>
          <BrandBlock>
            <Brand>
              Onofre <BrandAccent>Films</BrandAccent>
            </Brand>
            <BrandTag>Cada frame, uma história; cada momento, uma emoção.</BrandTag>
          </BrandBlock>

          <Nav>
            <NavLink to="/">Catálogo</NavLink>
            {/* <NavLink to="/sobre">Sobre</NavLink> */}
          </Nav>
        </Header>

        <Main>
          <Routes>
            {appRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
          </Routes>
        </Main>

        <Footer>
          © {new Date().getFullYear()} Onofre Films • Cada frame, uma história; cada momento, uma emoção.
        </Footer>
      </AppWrapper>
    </BrowserRouter>
  );
}

export default App;
