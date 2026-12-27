import fs from "fs";
import path from "path";
import {ProblemDefinitionParser } from "./ProblemDefinitionGenerator";
import {FullProblemDefinitionParser } from "./FullProblemDefinitionGenerator";

function generatePartialBoilerplate(generatorFilePath: string) {
  const inputFilePath = path.join(__dirname, generatorFilePath, "Structure.md");
  const boilerplatePath = path.join(
    __dirname,
    generatorFilePath,
    "boilerplate",
  );

  const input = fs.readFileSync(inputFilePath, "utf-8");

  const parser = new ProblemDefinitionParser();
  parser.parse(input);

  const cppCode = parser.generateCpp();
  const jsCode = parser.generateJs();
  const rustCode = parser.generateRust();

  if (!fs.existsSync(boilerplatePath)) {
    fs.mkdirSync(boilerplatePath, { recursive: true });
  }

  fs.writeFileSync(path.join(boilerplatePath, "function.cpp"), cppCode);
  fs.writeFileSync(path.join(boilerplatePath, "function.js"), jsCode);
  fs.writeFileSync(path.join(boilerplatePath, "function.rs"), rustCode);

  console.log("Boilerplate code generated successfully!");
}

function generateFullBoilerPLate(generatorFilePath: string){
  const inputFilePath = path.join(__dirname, generatorFilePath, "Structure.md");
  const boilerplatePath = path.join(
    __dirname,
    generatorFilePath,
    "boilerplate-full",
  );

  const input = fs.readFileSync(inputFilePath, "utf-8");

  const parser = new FullProblemDefinitionParser();
  parser.parse(input);

  const cppCode = parser.generateCpp();
  const jsCode = parser.generateJs();
  const rustCode = parser.generateRust();

  if(!fs.existsSync(boilerplatePath)){
    fs.mkdirSync(boilerplatePath, { recursive: true });
  }

  fs.writeFileSync(path.join(boilerplatePath, "function.cpp"), cppCode);
  fs.writeFileSync(path.join(boilerplatePath, "function.js"), jsCode);
  fs.writeFileSync(path.join(boilerplatePath, "function.rs"), rustCode);

  console.log("Boilerplate code generated successfully!");
}

generatePartialBoilerplate(process.env.GENERATOR_FILE_PATH ?? "");
generateFullBoilerPLate(process.env.GENERATOR_FILE_PATH ?? "");
