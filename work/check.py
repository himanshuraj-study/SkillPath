from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':1360,'height':900})
 t.set_default_timeout(2500)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto('http://localhost:3000')
 t.screenshot(path='work/dashboard.png')
 def click(a):t.locator('[data-action="'+a+'"]').first.click()
 click('skill:0')
 click('toggle:0')
 t.reload()
 assert t.locator('.node.Completed').count()==1
 click('edit')
 t.locator('input[value="7"]').check()
 assert t.locator('.warn').count()
 click('apply')
 click('list')
 assert t.locator('.row').count()==12
 click('graph')
 for i in range(6):
  click('path:'+str(i))
  assert t.locator('.node').count()>6
  click('plus')
  click('fit')
 t.set_viewport_size({'width':375,'height':810})
 t.click('#menu')
 click('path:0')
 assert t.evaluate('document.documentElement.scrollWidth')==375
 click('choose')
 t.locator('dialog [data-action="path:1"]').click()
 assert not errors,errors
 print('Browser smoke passed')
