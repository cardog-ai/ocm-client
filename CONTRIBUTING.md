# Contributing to @cardog/ocm-client

Thanks for your interest in contributing! This library provides a TypeScript client for the [Open Charge Map](https://openchargemap.org) API.

## About Open Charge Map

[Open Charge Map (OCM)](https://openchargemap.org) is the world's largest open database of EV charging locations. It's a community-driven, non-commercial project that has been providing free access to charging station data since 2011.

**This client library is an unofficial community contribution.** The OCM project itself is maintained by volunteers and relies on community contributions for data quality and coverage.

### Supporting OCM

If you find this library useful, consider supporting the Open Charge Map project directly:

- **Contribute data**: Add or update charging stations at [openchargemap.org](https://openchargemap.org)
- **Report issues**: Help improve data quality by reporting incorrect information
- **Donate**: Support OCM's infrastructure costs at [opencollective.com/openchargemap](https://opencollective.com/openchargemap)
- **Spread the word**: Help grow the community

## Contributing to This Library

### Reporting Bugs

Before creating bug reports, please check existing issues. When reporting:

- Use a clear, descriptive title
- Describe steps to reproduce the problem
- Include code snippets and API responses where relevant
- Note your environment (Node.js version, OS, package version)

### Suggesting Enhancements

We welcome suggestions! Please:

- Use a clear, descriptive title
- Explain why the enhancement would be useful
- Consider how it aligns with the OCM API capabilities

### Pull Requests

1. Fork the repo and create your branch from `main`
2. Add tests for new functionality
3. Ensure tests pass (`pnpm test`)
4. Lint your code (`pnpm lint`)
5. Format your code (`pnpm format`)
6. Submit the pull request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/ocm-client.git
cd ocm-client

# Install dependencies
pnpm install

# Development mode (watch)
pnpm dev

# Run tests
pnpm test

# Build
pnpm build

# Lint and format
pnpm lint
pnpm format
```

## Project Structure

```
src/
├── index.ts           # Main exports
├── client.ts          # OCMClient class
└── types/
    ├── index.ts       # Type exports
    ├── enums.ts       # Standard enums (connection types, etc.)
    ├── reference.ts   # Reference data types
    ├── poi.ts         # POI/ChargePoint types
    └── requests.ts    # Request/response types
```

## Coding Standards

- TypeScript strict mode
- Follow existing code style (ESLint + Prettier)
- Add JSDoc comments for public APIs
- Prefer explicit types over `any`
- Write descriptive commit messages

## API Compatibility

This library targets the OCM API v4. When contributing:

- Reference the [OCM API documentation](https://openchargemap.org/site/develop/api)
- Test against the live API when possible
- Document any API quirks or limitations discovered

## Questions?

- For library issues: Open a GitHub issue
- For OCM API questions: Visit [community.openchargemap.org](https://community.openchargemap.org)

Thank you for contributing!
