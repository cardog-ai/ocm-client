# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2024-12-30

### Added

- Initial release
- `OCMClient` class with full API support
- `searchPOI()` - Search charging stations with filters (location, distance, connector types, power, etc.)
- `getPOI()` - Get a specific charging station by ID
- `searchPOIGeoJSON()` - Get search results in GeoJSON format
- `getPOIUpdates()` - Get stations modified since a specific date
- `getReferenceData()` - Fetch all lookup tables (connection types, status types, etc.)
- `authenticate()` - User authentication
- `submitPOI()` - Submit new charging stations (requires auth)
- `submitComment()` - Submit comments/check-ins (requires auth)
- Full TypeScript types for all OCM API entities
- Standard enums for connection types, status types, usage types
- `OCMAPIError` class for structured error handling
- ESM and CommonJS builds
- Full TypeScript declarations

[Unreleased]: https://github.com/cardog-ai/ocm-client/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/cardog-ai/ocm-client/releases/tag/v0.1.0
