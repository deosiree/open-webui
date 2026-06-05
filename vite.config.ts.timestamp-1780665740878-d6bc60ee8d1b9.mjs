// vite.config.ts
import { sveltekit } from "file:///mnt/c/Documents/Repertory/personal/open-webui/node_modules/@sveltejs/kit/src/exports/vite/index.js";
import { defineConfig } from "file:///mnt/c/Documents/Repertory/personal/open-webui/node_modules/vite/dist/node/index.js";
import { viteStaticCopy } from "file:///mnt/c/Documents/Repertory/personal/open-webui/node_modules/vite-plugin-static-copy/dist/index.js";
var vite_config_default = defineConfig({
  plugins: [
    sveltekit(),
    viteStaticCopy({
      targets: [
        {
          src: "node_modules/onnxruntime-web/dist/*.jsep.*",
          dest: "wasm"
        }
      ]
    })
  ],
  define: {
    APP_VERSION: JSON.stringify(process.env.npm_package_version),
    APP_BUILD_HASH: JSON.stringify(process.env.APP_BUILD_HASH || "dev-build")
  },
  build: {
    sourcemap: true
  },
  worker: {
    format: "es"
  },
  esbuild: {
    pure: process.env.ENV === "dev" ? [] : ["console.log", "console.debug", "console.error"]
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvbW50L2MvRG9jdW1lbnRzL1JlcGVydG9yeS9wZXJzb25hbC9vcGVuLXdlYnVpXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvbW50L2MvRG9jdW1lbnRzL1JlcGVydG9yeS9wZXJzb25hbC9vcGVuLXdlYnVpL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9tbnQvYy9Eb2N1bWVudHMvUmVwZXJ0b3J5L3BlcnNvbmFsL29wZW4td2VidWkvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBzdmVsdGVraXQgfSBmcm9tICdAc3ZlbHRlanMva2l0L3ZpdGUnO1xuaW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XG5cbmltcG9ydCB7IHZpdGVTdGF0aWNDb3B5IH0gZnJvbSAndml0ZS1wbHVnaW4tc3RhdGljLWNvcHknO1xuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuXHRwbHVnaW5zOiBbXG5cdFx0c3ZlbHRla2l0KCksXG5cdFx0dml0ZVN0YXRpY0NvcHkoe1xuXHRcdFx0dGFyZ2V0czogW1xuXHRcdFx0XHR7XG5cdFx0XHRcdFx0c3JjOiAnbm9kZV9tb2R1bGVzL29ubnhydW50aW1lLXdlYi9kaXN0LyouanNlcC4qJyxcblxuXHRcdFx0XHRcdGRlc3Q6ICd3YXNtJ1xuXHRcdFx0XHR9XG5cdFx0XHRdXG5cdFx0fSlcblx0XSxcblx0ZGVmaW5lOiB7XG5cdFx0QVBQX1ZFUlNJT046IEpTT04uc3RyaW5naWZ5KHByb2Nlc3MuZW52Lm5wbV9wYWNrYWdlX3ZlcnNpb24pLFxuXHRcdEFQUF9CVUlMRF9IQVNIOiBKU09OLnN0cmluZ2lmeShwcm9jZXNzLmVudi5BUFBfQlVJTERfSEFTSCB8fCAnZGV2LWJ1aWxkJylcblx0fSxcblx0YnVpbGQ6IHtcblx0XHRzb3VyY2VtYXA6IHRydWVcblx0fSxcblx0d29ya2VyOiB7XG5cdFx0Zm9ybWF0OiAnZXMnXG5cdH0sXG5cdGVzYnVpbGQ6IHtcblx0XHRwdXJlOiBwcm9jZXNzLmVudi5FTlYgPT09ICdkZXYnID8gW10gOiBbJ2NvbnNvbGUubG9nJywgJ2NvbnNvbGUuZGVidWcnLCAnY29uc29sZS5lcnJvciddXG5cdH1cbn0pO1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUE0VCxTQUFTLGlCQUFpQjtBQUN0VixTQUFTLG9CQUFvQjtBQUU3QixTQUFTLHNCQUFzQjtBQUUvQixJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMzQixTQUFTO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixlQUFlO0FBQUEsTUFDZCxTQUFTO0FBQUEsUUFDUjtBQUFBLFVBQ0MsS0FBSztBQUFBLFVBRUwsTUFBTTtBQUFBLFFBQ1A7QUFBQSxNQUNEO0FBQUEsSUFDRCxDQUFDO0FBQUEsRUFDRjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ1AsYUFBYSxLQUFLLFVBQVUsUUFBUSxJQUFJLG1CQUFtQjtBQUFBLElBQzNELGdCQUFnQixLQUFLLFVBQVUsUUFBUSxJQUFJLGtCQUFrQixXQUFXO0FBQUEsRUFDekU7QUFBQSxFQUNBLE9BQU87QUFBQSxJQUNOLFdBQVc7QUFBQSxFQUNaO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDUCxRQUFRO0FBQUEsRUFDVDtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1IsTUFBTSxRQUFRLElBQUksUUFBUSxRQUFRLENBQUMsSUFBSSxDQUFDLGVBQWUsaUJBQWlCLGVBQWU7QUFBQSxFQUN4RjtBQUNELENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
