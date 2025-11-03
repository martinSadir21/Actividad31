import React, { useState } from "react";
import styled from "styled-components";

const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;
const Title = styled.h2`
  font-family: "Courier New", monospace;
  font-weight: 700;
  color: #2f4872;
  margin: 0 0 8px;
`;
const CircleWrap = styled.div`
  position: relative;
  display: grid;
  place-items: center;
`;
const ValueCircle = styled.div`
  width: 140px;
  height: 140px;
  border-radius: 999px;
  background: #222;
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 48px;
  font-weight: 800;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
`;
const RoundBtn = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${(p) => (p.left ? "left:-22px;" : "right:-22px;")}
  width: 52px;
  height: 52px;
  border-radius: 999px;
  border: 2px solid #bdbdbd;
  background: ${(p) => (p.solid ? "#333" : "#fff")};
  color: ${(p) => (p.solid ? "#fff" : "#333")};
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0,0,0,.15);
  user-select: none;
  &:active { transform: translateY(-50%) scale(.98); }
`;

export default function CounterFunction({ initial = 23 }) {
  const [value, setValue] = useState(initial);
  return (
    <Box>
      <Title>Function Counter</Title>
      <CircleWrap>
        <RoundBtn left onClick={() => setValue((v) => v - 1)}>−</RoundBtn>
        <ValueCircle>{value}</ValueCircle>
        <RoundBtn solid onClick={() => setValue((v) => v + 1)}>+</RoundBtn>
      </CircleWrap>
    </Box>
  );
}