"use client";

/**
 * The single entry point for GSAP: animation code imports from here, not from the
 * packages, so that plugins are registered once.
 */

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
