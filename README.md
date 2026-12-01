# Deploy a server-rendered Next.js storefront to AWS Amplify

This sample is a storefront built with Next.js 16 (App Router, server-side rendering). It deploys to AWS Amplify. It shows a small shop called Silly Sourdough with 4 made-up products (a sourdough loaf, yeast in a jar, a hat and a tee) and a detail page for each one. The shop page (`/shop`), the product pages (`/products/[id]`) and the JSON route handler (`/api/products`) render on the server for each request. The home page (`/`) and the About page (`/about`) are static. Product data comes from `data/products.json` in this repo, so there is no database and no API key.

Deploy this app with only the `aws amplifygen3` commands in this README.

This sample is for learning and demonstration. It isn't meant for production use as is.

## Deploy

Requirements: the latest AWS CLI v2 and AWS credentials.

### Deploy to preview

To deploy this app to a preview environment in AWS, run this command from the repo root:

```bash
aws amplifygen3 deploy
```

The first run creates the app from `amplify.jsonc`. AWS Amplify runs `next build` and packages the output for you, so you don't need to build it first.

After the deploy, open the URL on the `Visit:` line that the command prints. Run the command again to deploy each change to preview.

### Deploy to production

When the preview works, deploy to production:

```bash
aws amplifygen3 deploy -e production
```

Production keeps serving its current version until you run this command.

## Develop locally

Run the storefront on your computer. You don't need an AWS account, and it costs nothing. You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

`npm run dev` starts the shop at `http://localhost:3000`. To check the JSON route, open `http://localhost:3000/api/products`.

To make the shop yours, edit `src/shop.ts` (shop name, headline, colors and About text) and `data/products.json` (your products). Put your product images in `public/products/`.

## Roll back a deployment

AWS Amplify supports instant rollbacks. To roll back to the previous deployment, run:

```bash
aws amplifygen3 rollback --env production
```

To confirm the rollback, run `aws amplifygen3 deployment get --env production`. The `Deployment id` line shows the deployment that serves your site.

Nothing is rebuilt, so the rollback is instant.

For more detail, see [Promote a deployment](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-promote.html).

## Free tier

This app runs on the free Basic plan, which includes hosting. Amplify never bills you on Basic. The shop page, the product pages and the JSON route render on the server, so they also use the compute allowance.

For plans and limits, see [AWS Amplify pricing](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html).

## Clean up

To delete the app and everything it created in AWS, run:

```bash
aws amplifygen3 app delete --app sample-amplify-nextjs-ssr
```

This deletes the app's preview and production environments. You can't undo it.

## Learn more

- [AWS Amplify](https://aws.amazon.com/amplify/)
- [AWS Amplify documentation](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

## Security

See [CONTRIBUTING](CONTRIBUTING.md#security-issue-notifications) for more information.

## License

This sample is licensed under the MIT-0 License. See the [LICENSE](LICENSE) file.
