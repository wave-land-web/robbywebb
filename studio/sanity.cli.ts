import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'o6m55439',
    dataset: 'production',
  },
  deployment: {
    // The hosted Studio at robbywebb.sanity.studio, so `sanity deploy` doesn't ask which one
    appId: '2aaa4cae4b91140a58318cc5',
  },
})
