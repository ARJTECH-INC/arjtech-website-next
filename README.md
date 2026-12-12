# ARJTECH Website Next

Parallel development repository for the next-generation ARJTECH website.

## Branches

- `develop`: integrated development
- `main`: staging release candidate
- `feature/*`: individual implementation work

## Environments

- Development: local Jekyll server
- Staging: `staging.arjtech.ca` after GitHub Pages configuration
- Production: promoted separately to `jayshah58/arjtech-website`

## Local setup

```bash
bundle install
bundle exec jekyll serve --config _config.yml,_config.development.yml
```

The production website remains in `jayshah58/arjtech-website`. Do not add the production `CNAME` to this repository.
