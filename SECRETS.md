# GitHub Secrets - SwiftCache Marketing

## Configured Secrets

### Stripe (Billing)
- `STRIPE_SECRET_KEY` - Stripe test key for sandbox billing integration

### AWS (Deployment - Future)
When ready to deploy to S3:
- `AWS_ACCESS_KEY_ID` - AWS access key
- `AWS_SECRET_ACCESS_KEY` - AWS secret key  
- `CLOUDFRONT_DISTRIBUTION_ID` - CloudFront distribution ID

## Adding Secrets

```bash
# Add a secret via GitHub CLI
gh secret set SECRET_NAME --body "secret-value"

# List all secrets
gh secret list
```

## Notes

- Stripe key is for **test mode** only (sk_test_...)
- Production keys should be added separately when going live
- Never commit actual secret values to git
