import { ResumesLayout } from "@/shared/components/layouts/resumes";
import { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return <ResumesLayout>{children}</ResumesLayout>;
};

export default Layout;
