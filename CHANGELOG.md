# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-02-20

### Added
- Automatic detection and installation of skills CLI if missing
- Improved error handling with user-friendly messages
- Comprehensive installation documentation for 15+ MCP clients
- Badges for npm version, license, and MCP compatibility
- "What are Skills?" section explaining the concept
- Contributing guidelines
- Support section with contact information

### Changed
- Increased default command timeout from 30s to 60s
- Increased skill installation timeout to 120s for large skills
- Separated production vs development installation instructions
- Updated all installation commands to use npm package instead of local paths
- Improved tool descriptions with clear read-only flags
- Converted configuration documentation to English
- Enhanced README structure and clarity
- Confirmed Apache-2.0 license (consistent with LICENSE file)

### Fixed
- Corrected hardcoded paths (D:/Projects/) in installation examples
- Fixed package.json author field (now "Koder SpA <hello@koder.spa>")
- Confirmed license as Apache-2.0 (matching LICENSE file)
- Added missing repository, homepage, and bugs fields in package.json
- Removed unimplemented features (User profile, Initial state) from documentation

## [1.0.0] - 2026-02-18

### Added
- Initial release
- Three core MCP tools: findSkills, installSkill, selectSkill
- Integration with skills.sh CLI
- Basic MCP server implementation
- TypeScript support with Zod schemas
- Published to npm as @koderspa/mcp-skills
