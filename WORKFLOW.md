# AI Workflow Comparison

## Overview

For this exercise, I implemented the same React settings form using two different prompting approaches to understand how prompt quality affects AI-generated code and the overall development workflow.

## Round 1 – Vague Prompt

I started with a very simple prompt:

> "Create a React settings form."

The AI generated a basic form that fulfilled the request at a surface level. However, the implementation lacked clear requirements, structured validation, accessibility considerations, testing, and a verification process. Although the generated code was usable, it required significantly more manual review to determine what was missing. Since the prompt contained almost no context, the AI made assumptions about the desired behavior.

## Round 2 – Detailed Prompt

For the second attempt, I used a fresh conversation and provided a detailed specification. The prompt clearly described the project, required fields, validation rules, accessibility expectations, responsive design requirements, reusable code structure, and a verification step. I also asked the AI to review its own solution after implementation.

The resulting implementation was much more complete. It included proper validation, reusable components, accessible labels, a disabled submit button during submission, automated tests, and a successful production build. The AI also listed its own assumptions and limitations after completing the implementation.

## Comparison

The difference between both approaches was significant. The vague prompt produced code that worked only at a basic level and required more manual review. The detailed prompt produced cleaner code, better structure, improved accessibility, stronger validation, and included verification through automated tests and a production build.

Although writing the detailed prompt took slightly longer, it reduced the overall development time because much less manual correction was required afterward.

## Manual Review

I manually tested all major functionality, including required field validation, email validation, password length, password confirmation, responsive layout, and submit button behavior. All core functionality worked as expected.

During testing, I noticed one limitation: the **Dark Mode** and **Email Notifications** preference controls are currently visual form controls only and do not perform any functional action or persist any settings. I identified this during manual testing, and it is something I would improve in a future iteration.

## Conclusion

This exercise demonstrated that the quality of the prompt has a direct impact on the quality of the generated code. A detailed prompt combined with verification and manual review produced a much more reliable implementation while reducing the overall review effort.
