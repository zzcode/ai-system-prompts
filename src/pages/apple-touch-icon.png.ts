// Static share/icon image emitted at build time (kept as text so it
// ships through the normal file-push flow; no binary in the repo).
const b64 = [
  'iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAACoFBMVEVMaXEzZswkUs8AAP8qVdQkUs8kU84kUs4kUtA/P78jUs8A',
  'VaojUs4iUc8kUs8jU88kUMwjU88jU88jU84Af/8kU88kUs4kU84jU84lVc8jUs4lUs4jVc0kUs8iUs4iVcwjU88jUs4kUs8kU84j',
  'U88iUdAkUs4kUs8kW8gkUs8jUs4jUs8lUc8jUs8kUs8hUc4jUs4kU84kU9AjUs8jUs4jU84kUs4kU88kU88jUs8lUc4jU84kU84k',
  'Us8kU88jUs8jU88kUc4lVc8jUs4iU80jU88kU88jU88kUs0iVdAjUs4kUc4jU88kU84kU84kUs8jU88iVcwlU9AkU84jUs4lUs8k',
  'U84jU88kU84kU84jU84hUNAkUs4kU88iUs4kUs4jUs4jUtAjUdEkU80kUs4uXNAnT88kVM8kU88jUc0lUtIiVdEkU84kUs4kUc4j',
  'U84jUs8jUs4gUs0jUc0kU84iU84kUs4kU88jUs4jUtAiVM0mVdAlVM8jUs4jUs4oUMkkUs8hU80jUs4kU84kUs8jU88jUs4jUs8k',
  'Us4jVc0kUs////8kU8+a3/+SqeeKo+WZyfWZr+kpV9Gj4P6b3/+c4P+h4f/b4/fi6Pk3ZdWl3/2nuuyf0Pem3vxSftyl4P7Y4ffI',
  '1PM5Y9QvXNInVdAyXtKl3Py7yvCk2forWNE5ZtVCb9g0YNO/zfGg0vglVM+bsemsvu2by/UoVtAmVc8vXtMsWdHM1/Sk2PqRqedF',
  'bdb2+P3t8ftijeFSd9nw8/yIouXk6vmMufBkht37/P6CneRykOBwm+b6+/7+/v87ZdSf4f9umuVIb9fz9vxFctmWxPNeiuCLuO9P',
  'ddhQfNye4f9fgtxtjN/9/v9/rOt8p+pegdxYe9pIdNk9Z9Q/aNWKXDMlAAAAi3RSTlMABfABBsz+/U0EkQPkUfy7I/vlTwLKlO/y',
  'NvNEM/ZKD8f5583mQsP3DsXJUEt7vDWIxEzxmHSacfXrL/jZy9rqQGow2DSQktdTPO1FVo3pxuweUritfKiAva46Jm93Jam5cjJo',
  'aQsgVUZIIi2Tv1SPwHkfbZlJ7qKzV1ghZ8/IE4suwuibunOXeCSq+S9BRgAAAAlwSFlzAAAk6QAAJOkBUCTn+AAABbZJREFUeJzV',
  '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',
].join('');
export function GET() {
  return new Response(Buffer.from(b64, 'base64'), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
