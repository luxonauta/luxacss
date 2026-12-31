import "./index.css";

import fs from "node:fs/promises";
import path from "node:path";

import type { ReactElement } from "react";

import { Tabs } from "@/components/tabs";

import CodeBlock from "../code-block";

interface RecipeProps {
  component: ReactElement;
  dirName: string;
}

/**
 * Reads a recipe's own source files, so the page shows exactly the code it renders.
 * Recipe pages are built ahead of time, so this runs during the build, from the docs folder.
 */
const readSourceCode = async (dirName: string) => {
  const directory = path.join(
    process.cwd(),
    "src/components/recipes",
    dirName.toLowerCase()
  );

  const [tsx, css] = await Promise.all([
    fs.readFile(path.join(directory, "index.tsx"), "utf-8"),
    fs.readFile(path.join(directory, "index.css"), "utf-8")
  ]);

  return { tsx, css };
};

export const Recipe = async ({ component, dirName }: RecipeProps) => {
  const sourceCode = await readSourceCode(dirName);

  return (
    <div className="example">
      <Tabs
        tabs={[
          {
            id: "preview",
            label: "Preview",
            content: <div className="preview">{component}</div>
          },
          {
            id: "tsx",
            label: "TSX",
            content: <CodeBlock lang="tsx">{sourceCode.tsx}</CodeBlock>
          },
          {
            id: "css",
            label: "CSS",
            content: <CodeBlock lang="css">{sourceCode.css}</CodeBlock>
          }
        ]}
      />
    </div>
  );
};
