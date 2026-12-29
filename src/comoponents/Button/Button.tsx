import "./Button.css";
//import type { ReactNode, JSX } from "react";
import type { ReactNode } from "react";
import { useGlobalContext } from "../../context/global.context";

interface Props {
  children: ReactNode;
  parentMethod: () => void;
}

// interface ChildrenProps {
//   children: JSX.Element;
// }

// export const ChildrenButton = ({ children }: ChildrenProps) => {
//   return <> {children} </>;
// };

interface ChildrenProps {
  children: ReactNode;
}

// export const ColorRed = ({ children }: ChildrenProps) => {
//   return <div style={{ color: "red" }}>{children}</div>;
//};
export const ColorRed = ({ children }: ChildrenProps) => {
  const { value } = useGlobalContext();
  return (
    <div className="color-red">
      {value}:{children}
    </div>
  );
};

export const Button = ({ children, parentMethod }: Props) => {
  const { setValue } = useGlobalContext();
  const handleClick = () => {
    setValue(10);
    parentMethod();
  };
  return (
    <button className="custom-button" onClick={handleClick}>
      {children}
    </button>
  );
};
