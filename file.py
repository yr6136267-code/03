f1=open("notes.txt") 
f2=open("notes.txt")
f3=open("notes.txt")
print(f1.fileno(),f2.fileno(),f3.fileno())
f2.close()

