# Git Workflow Rules

## Branch Naming Convention

### Format: `type/description`

**Types:**
- `feature/` - New features
- `fix/` - Bug fixes  
- `hotfix/` - Critical production fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates
- `test/` - Test additions/updates

**Examples:**
- `feature/user-authentication`
- `fix/payment-validation-error`
- `hotfix/security-patch`

## Commit Message Standards

### Format: `type: description`

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting changes
- `refactor:` - Code refactoring
- `test:` - Test changes
- `chore:` - Build/config changes

**Rules:**
- Use imperative mood ("Add" not "Added")
- Keep first line under 50 characters
- Add detailed description if needed

**Examples:**
```
feat: add user login functionality
fix: resolve payment processing timeout
docs: update API documentation
```

## Merge Workflow

### Development Process:
1. Create feature branch from `main`
2. Make commits following message standards
3. Push branch and create pull request
4. Code review required before merge
5. Use squash merge for feature branches
6. Delete branch after merge

### Q Developer Instructions:
- Always check current branch before making changes
- Create appropriate branch for the task type
- Write descriptive commit messages following standards
- Suggest branch creation if working on main
- Recommend pull request for significant changes
