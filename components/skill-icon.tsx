import type { IconType } from "react-icons";
import {
  SiAnthropic, SiClerk, SiCss, SiCursor, SiDjango, SiDocker, SiExpress, SiFastapi, SiGit, SiGithub, SiGithubactions,
  SiGooglegemini, SiHtml5, SiJavascript, SiJest, SiJsonwebtokens, SiLangchain, SiMongodb, SiMongoose, SiMui, SiMysql,
  SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiReact, SiRedux, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";

// First match wins. No color means the logo is monochrome and follows the text color.
const icons: [RegExp, IconType, string?][] = [
  [/^typescript/i, SiTypescript, "#4c93e6"],
  [/^javascript/i, SiJavascript, "#e8c321"],
  [/^python/i, SiPython, "#5c9fd6"],
  [/^html/i, SiHtml5, "#ee6a43"],
  [/^css/i, SiCss, "#9a6ae0"],
  [/^react/i, SiReact, "#35b8dc"],
  [/^next\.?js/i, SiNextdotjs],
  [/^redux/i, SiRedux, "#9a6fd8"],
  [/^tailwind/i, SiTailwindcss, "#22b1d1"],
  [/^material ui/i, SiMui, "#3b93f0"],
  [/^node/i, SiNodedotjs, "#68ad5c"],
  [/^express/i, SiExpress],
  [/^fastapi/i, SiFastapi, "#12a594"],
  [/^django/i, SiDjango, "#3f9c74"],
  [/^jwt/i, SiJsonwebtokens],
  [/^clerk/i, SiClerk, "#8b7bff"],
  [/^postgres/i, SiPostgresql, "#6b93d6"],
  [/^mongodb/i, SiMongodb, "#4fae55"],
  [/^mongoose/i, SiMongoose, "#d0504c"],
  [/^mysql/i, SiMysql, "#5a94b8"],
  [/^docker/i, SiDocker, "#3a97ee"],
  [/^aws/i, FaAws, "#f39a2d"],
  [/^ci\/cd/i, SiGithubactions, "#4b8ff5"],
  [/^jest/i, SiJest, "#d0567a"],
  [/^(anthropic|claude)/i, SiAnthropic],
  [/^google gemini/i, SiGooglegemini, "#7c8ff0"],
  [/^langchain/i, SiLangchain],
  [/^github/i, SiGithub],
  [/^git$/i, SiGit, "#ee6248"],
  [/^postman/i, SiPostman, "#f4713f"],
  [/^vs code/i, VscVscode, "#3a9be6"],
  [/^cursor/i, SiCursor],
];

/** Logo for a skill, or nothing when the skill has no logo of its own. */
export default function SkillIcon({ name }: { name: string }) {
  const match = icons.find(([pattern]) => pattern.test(name));
  if (!match) return null;
  const [, Icon, color] = match;
  return <Icon aria-hidden="true" className="shrink-0 text-base" style={color ? { color } : undefined} />;
}
