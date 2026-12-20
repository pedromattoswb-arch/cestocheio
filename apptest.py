import asyncio,json,sys,time
from playwright.async_api import async_playwright
SEED=json.load(open('/home/claude/cestocheio/src/out/seed.json'))
PLAN=sys.argv[1] if len(sys.argv)>1 else 'completo'
USER={"id":"00000000-0000-0000-0000-000000000001","aud":"authenticated","role":"authenticated","email":"ana@teste.com","app_metadata":{"cestocheio":PLAN,"cc_salgados":"ativo","cc_lanche":"ativo"},"user_metadata":{"full_name":"Ana Souza"}}
SES={"access_token":"x.y.z","token_type":"bearer","expires_in":3600,"expires_at":int(time.time())+3600,"refresh_token":"r","user":USER}
async def setup(ctx):
    async def auth(route):
        u=route.request.url
        if '/token' in u: await route.fulfill(status=200,content_type='application/json',body=json.dumps(SES))
        elif '/user' in u: await route.fulfill(status=200,content_type='application/json',body=json.dumps(USER))
        else: await route.fulfill(status=200,content_type='application/json',body='{}')
    async def rest(route):
        u=route.request.url
        if 'cc_conteudo' in u:
            import re; m=re.search(r'id=eq\.([a-z_]+)',u); k=m.group(1) if m else ''
            row=SEED.get(k); await route.fulfill(status=200,content_type='application/json',body=json.dumps({"data":row['data']} if row else None) if row else 'null', headers={'content-range':'0-0/1'})
        else: await route.fulfill(status=200 if route.request.method=='GET' else 201,content_type='application/json',body='null' if route.request.method=='GET' else '[]')
    SBJS=open('/tmp/sbjs/node_modules/@supabase/supabase-js/dist/umd/supabase.js').read()
    async def cdn(route): await route.fulfill(status=200,content_type='application/javascript',body=SBJS)
    await ctx.route('https://cdn.jsdelivr.net/**',cdn)
    async def blk(route): await route.abort()
    await ctx.route('https://fonts.googleapis.com/**',blk); await ctx.route('https://cdn.utmify.com.br/**',blk)
    await ctx.route('**/auth/v1/**',auth); await ctx.route('**/rest/v1/**',rest)
    await ctx.add_init_script("localStorage.setItem('cc-auth', JSON.stringify(%s))"%json.dumps(SES))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2); await setup(ctx)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append('c:'+m.text) if m.type=='error' else None)
        shots=sys.argv[2].split(',') if len(sys.argv)>2 else ['','receitas','c/frango','r/frango:2','casa','lista','cardapio','bonus','tabela','conversor','x/salgados','x/lanche']
        for h in shots:
            await pg.goto('http://localhost:8812/app/#/'+h); await pg.wait_for_timeout(1800)
            if h=='casa':
                await pg.fill('#ci','frango, batata'); await pg.click('#cb'); await pg.wait_for_timeout(400)
            if h=='r/frango:2':
                await pg.click('#al'); await pg.click('#tm'); await pg.wait_for_timeout(1500)
            await pg.screenshot(path='/home/claude/cestocheio/shots/'+(h.replace('/','_') or 'home')+'.png')
        print('errs',errs[:6])
        await b.close()
asyncio.run(main())
