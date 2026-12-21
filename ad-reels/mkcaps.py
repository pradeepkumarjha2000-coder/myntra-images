from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1080,1920
NAVY=(12,26,75,255); PINK=(233,65,122,255); GREY=(70,84,111,255)
FB="/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
FM="/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf"
def F(p,s): return ImageFont.truetype(p,s)

def pill(box, lines, radius=34):
    """lines = [(text, font, color), ...]  box=(x,y,w,h)"""
    x,y,w,h=box
    img=Image.new("RGBA",(W,H),(0,0,0,0))
    # shadow
    sh=Image.new("RGBA",(W,H),(0,0,0,0))
    ImageDraw.Draw(sh).rounded_rectangle([x,y+8,x+w,y+h+8],radius=radius,fill=(10,20,45,70))
    sh=sh.filter(ImageFilter.GaussianBlur(14))
    img=Image.alpha_composite(img,sh)
    d=ImageDraw.Draw(img)
    d.rounded_rectangle([x,y,x+w,y+h],radius=radius,fill=(255,255,255,255))
    # measure
    hs=[]; ws=[]
    for t,f,c in lines:
        bb=d.textbbox((0,0),t,font=f); hs.append(bb[3]-bb[1]); ws.append(bb[2]-bb[0])
    gap=14
    total=sum(hs)+gap*(len(lines)-1)
    cy=y+(h-total)/2
    for i,(t,f,c) in enumerate(lines):
        bb=d.textbbox((0,0),t,font=f)
        tx=x+(w-(bb[2]-bb[0]))/2 - bb[0]
        d.text((tx,cy-bb[1]),t,font=f,fill=c)
        cy+=hs[i]+gap
    return img

BAR=(56,1166,968,315)
HOOK=(160,512,760,300)

caps={
 "hookA":(HOOK,[("Underwire digging in",F(FB,62),NAVY),("by lunchtime?",F(FB,62),PINK)]),
 "hookB":(HOOK,[("Still adjusting your bra",F(FB,56),NAVY),("every 2 hours?",F(FB,56),PINK)]),
 "c2":(BAR,[("Meet the Jelly Bra",F(FB,76),NAVY),("Zero wire  ·  Soft stretch  ·  Invisible fit",F(FM,38),GREY)]),
 "c3":(BAR,[("So soft,",F(FB,66),NAVY),("you forget it's on",F(FB,66),PINK)]),
 "c4":(BAR,[("Stretch, reach, move —",F(FB,60),NAVY),("nothing digs in",F(FB,60),PINK)]),
 "c5":(BAR,[("Even under a fitted tee,",F(FB,58),NAVY),("zero bra lines",F(FB,58),PINK)]),
}
for k,(box,lines) in caps.items():
    pill(box,lines).save(f"cap_{k}.png")
    print("saved",k)
