"use client";

import { createContext, useContext } from "react";
import type { WorkItem } from "@/lib/assistant/types";

export interface HomeData {
  caseStudies: WorkItem[];
  products: WorkItem[];
}

const HomeDataContext = createContext<HomeData>({ caseStudies: [], products: [] });

export const HomeDataProvider = HomeDataContext.Provider;
export const useHomeData = () => useContext(HomeDataContext);
