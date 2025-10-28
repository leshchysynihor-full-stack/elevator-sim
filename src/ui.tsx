import styled, { createGlobalStyle } from "styled-components";

export const Global = createGlobalStyle`
  :root {
    --building-width: 320px;
    --floor-height: 72px;
    --elevator-size: 54px;
  }
`;

export const Campus = styled.div`
  display: grid;
  gap: 24px;
`;

export const BuildingWrap = styled.div`
  padding: 8px 8px 16px 8px;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid ${({ theme }) => theme.colors.cardBorder};
  border-radius: ${({ theme }) => theme.radius.card};
  box-shadow: ${({ theme }) => theme.shadow.card};
`;

export const BuildingTitle = styled.div`
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.02em;
  color: #1d2347;
  text-align: center;
  margin: 8px 0 12px;
`;

export const ElevatorsGrid = styled.div`
  display: grid;
  gap: 20px;
  @media (min-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
