import { screen, render } from "@testing-library/react";
import SignupMethodText from "./SignupMethodText";
import { USER_SIGNUP_METHODS } from "@/core/constants";

jest.mock("@/core/constants/user", () => ({
  USER_SIGNUP_METHOD_LABELS: {
    0: "Email",
    1: "Google",
    2: "Facebook",
  },
}));
describe("SignUp methode component", () => {
  test("render corect label for valid method", () => {
    render(<SignupMethodText method={1} />);
    expect(screen.getByText("Google")).toBeInTheDocument;
  });
  test("render Uknown for invalid methode", () => {
    render(<SignupMethodText method={999} />);
    expect(screen.getByText("Unknown")).toBeInTheDocument;
  });
});
